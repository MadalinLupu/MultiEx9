import { createClient } from '@supabase/supabase-js';

// Configuration Supabase
// Essayer d'abord les variables d'environnement, sinon utiliser les valeurs hardcodées
const SUPABASE_URL = 
  process.env.EXPO_PUBLIC_SUPABASE_URL || 
  'https://iiahlpkpgbpfmknuphfw.supabase.co';

// Configuration de la clé API
// Essayer d'abord les variables d'environnement, sinon utiliser la clé hardcodée
// ⚠️ Si la publishable key ne fonctionne pas, utilisez la clé "anon" (Legacy) depuis Supabase Dashboard
const SUPABASE_ANON_KEY = 
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 
  'sb_publishable_eItSv6pE77kCis8ofNSduA_s_D8nTk9';

// Debug: Afficher les valeurs chargées (sans exposer la clé complète)
if (__DEV__) {
  console.log('🔍 Supabase Configuration:');
  console.log('  URL:', SUPABASE_URL);
  console.log('  Key loaded from env:', !!process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY);
  console.log('  Key (first 30 chars):', SUPABASE_ANON_KEY.substring(0, 30) + '...');
}

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  const errorMsg = 
    '⚠️  Supabase URL ou Anon Key manquants.\n' +
    'Assurez-vous de définir EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY dans votre .env\n' +
    'URL: ' + (SUPABASE_URL || 'MANQUANT') + '\n' +
    'Key: ' + (SUPABASE_ANON_KEY ? 'PRÉSENTE' : 'MANQUANTE');
  console.error(errorMsg);
  throw new Error(errorMsg);
}

// Créer et exporter le client Supabase
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false, // Pour React Native, désactiver la persistance par défaut
  },
});
