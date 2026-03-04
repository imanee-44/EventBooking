const supabase = require('../config/supabase');

// Sign up new user
const signUp = async (req, res) => {
  const { email, password, firstName, lastName, phone } = req.body;

  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ error: 'Email, password, first name and last name are required' });
  }

  try {
    // 1. Create secure user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          phone: phone || null
        }
      }
    });

    if (authError) {
      return res.status(400).json({ error: authError.message });
    }

    // 2. Insert user into public database profile table (`app_users`) to maintain relational integrity
    // Notice: usually, Supabase uses trigger to insert into public.users but here we can manually insert or rely on triggers.
    // If we manually insert:
    if (authData.user) {
      const { error: dbError } = await supabase
        .from('app_users')
        .insert([{
          email: email,
          password: 'Managed by Supabase Auth',
          first_name: firstName,
          last_name: lastName,
          phone: phone || null,
          role: 'user'
        }]);
        
      if (dbError) {
        // Log error but we don't necessarily fail the auth creation
        console.error('Error inserting into app_users table: ', dbError.message);
      }
    }

    return res.status(201).json({
      message: 'User created successfully',
      user: authData.user,
      session: authData.session
    });
  } catch (err) {
    console.error('Sign up unexpected error: ', err);
    return res.status(500).json({ error: 'Server error during sign up' });
  }
};

// Sign in existing user
const signIn = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({ error: error.message });
    }

    return res.status(200).json({
      message: 'Signed in successfully',
      user: data.user,
      session: data.session
    });
  } catch (err) {
    console.error('Sign in unexpected error: ', err);
    return res.status(500).json({ error: 'Server error during sign in' });
  }
};

// Sign out user
const signOut = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(400).json({ error: 'No authorization header provided' });
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    // We sign out using the specific user's token (we must create a scoped client for robust admin signout, but global client auth.signOut() clears local session.
    // Since we're in a Node backend without persistent local storage for the client,
    // relying on Supabase Admin API to invalidate token or UI to clear token is better.
    // However, we can call supabase.auth.signOut() just in case.
    const { error } = await supabase.auth.admin?.signOut(token) || await supabase.auth.signOut();
    
    if (error) {
      return res.status(400).json({ error: error.message });
    }
    
    return res.status(200).json({ message: 'Signed out successfully' });
  } catch (err) {
    console.error('Sign out error: ', err);
    return res.status(500).json({ error: 'Server error during sign out' });
  }
};

// Get current user profile
const getProfile = async (req, res) => {
  // User is already attached via authenticateUser middleware
  const user = req.user;
  
  try {
    // Fetch additional profile data from our custom `app_users` table
    const { data: profileData, error } = await supabase
      .from('app_users')
      .select('id, email, first_name, last_name, phone, role')
      .eq('email', user.email)
      .single();
      
    if (error && error.code !== 'PGRST116') { // PGRST116 is "No rows returned"
      console.error('Error fetching profile from DB: ', error);
    }
    
    return res.status(200).json({
      auth_user: user,
      profile: profileData || null
    });
  } catch (err) {
    return res.status(500).json({ error: 'Server error fetching profile' });
  }
};

module.exports = {
  signUp,
  signIn,
  signOut,
  getProfile
};
