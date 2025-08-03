const { createClient } = require('@supabase/supabase-js')

// Vos vraies valeurs du .env.local
const supabaseUrl = 'https://pclwnwswftkvemumagus.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjbHdud3N3ZnRrdmVtdW1hZ3VzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyNDM0NDIsImV4cCI6MjA2OTgxOTQ0Mn0.LauwjROLKYatKIUurLegnMv42PSEFz5jxL3vzXZMBM4'

console.log('🔗 Connexion à:', supabaseUrl)

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testTables() {
  console.log('=== Test de connexion Supabase ===\n')
  
  // Test des tables principales
  const tableTests = ['users', 'tickets', 'projectinfo', 'teams', 'ticketmessages']
  
  for (const table of tableTests) {
    try {
      const { data, error } = await supabase
        .from(table)
        .select('*')
        .limit(3)
      
      if (error) {
        console.log(`❌ Table "${table}": ${error.message}`)
      } else {
        console.log(`✅ Table "${table}": OK - ${data.length} lignes trouvées`)
        if (data.length > 0) {
          console.log('   Premier enregistrement:', JSON.stringify(data[0], null, 2))
        }
      }
    } catch (e) {
      console.log(`❌ Table "${table}": ${e.message}`)
    }
    console.log('') // Ligne vide
  }
  
  // Test spécial pour les utilisateurs
  console.log('=== Détail des utilisateurs ===')
  try {
    const { data: users, error } = await supabase
      .from('users')
      .select('*')
    
    if (!error && users) {
      console.log(`👥 Nombre total d'utilisateurs: ${users.length}`)
      users.forEach((user, index) => {
        console.log(`   User ${index + 1}:`, {
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name
        })
      })
    }
  } catch (e) {
    console.log('Erreur utilisateurs:', e.message)
  }
}

testTables().catch(console.error)
