// src/supabaseClient.js

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://injhhlwvlktmvmdifjyd.supabase.co'
// Si estás usando CRA, pon REACT_APP_ delante
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY

console.log('Supabase Key:', process.env.REACT_APP_SUPABASE_KEY)


// Crear cliente Supabase
export const supabase = createClient(supabaseUrl, supabaseKey)
