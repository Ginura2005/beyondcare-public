import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE_SERVICE_ROLE_KEY in .env.local! Please add it to bypass RLS.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Minimal mock data for seeding
const HOMES = [
  {
    originalId: 'home-001',
    name: "Sevana Children's Home",
    district: 'Colombo',
    story: 'Sevana has been a place of warmth and hope for children in the Colombo district since 2003. We believe every child deserves stability, love, and a chance to grow — and we actively work toward family reunification wherever possible.',
    care_approach: 'Holistic care with a focus on education, emotional wellbeing, and family reintegration. We run monthly family counselling sessions and vocational support for parents.',
    year_established: 2003,
    verified_at: new Date().toISOString(),
    deinstitutionalization_active: true,
    aggregate_child_count: 18,
    reunified_this_year: 4,
    aggregate_supporter_count: 142,
    needs: ['Educational support', 'Medical care', 'Nutritional meals'],
    latitude: 6.9271,
    longitude: 79.8612,
    cover_color: 'from-blue-100 to-lavender-100',
    bank_name: 'Commercial Bank of Ceylon',
    bank_account_name: "Sevana Children's Home Fund",
  },
  {
    originalId: 'home-002',
    name: 'Metta House',
    district: 'Kandy',
    story: 'Nestled in the hills of Kandy, Metta House has cared for children since 1998. Our name means "loving kindness" in Pali, and it reflects everything we do — from our daily routines to our long-term vision of every child returning to a stable family.',
    care_approach: 'Child-centred care with strong community ties. We partner with local schools, health clinics, and the provincial probation office for family tracing and reunification support.',
    year_established: 1998,
    verified_at: new Date().toISOString(),
    deinstitutionalization_active: true,
    aggregate_child_count: 24,
    reunified_this_year: 6,
    aggregate_supporter_count: 209,
    needs: ['School fees', 'Medical care', 'Vocational training'],
    latitude: 7.2906,
    longitude: 80.6337,
    cover_color: 'from-mint-100 to-blue-100',
    bank_name: "People's Bank",
    bank_account_name: "Metta House Children's Fund",
  },
  {
    originalId: 'home-003',
    name: 'Suwa Shakthi Home',
    district: 'Galle',
    story: 'Suwa Shakthi — meaning "health strength" — serves children in the Southern Province who face health vulnerabilities alongside social challenges. Our team includes a resident nurse and partnerships with three local hospitals.',
    care_approach: 'Medical-first holistic care. Every child receives regular health screenings, nutritional support, and psychological counselling alongside education.',
    year_established: 2010,
    verified_at: new Date().toISOString(),
    deinstitutionalization_active: false,
    aggregate_child_count: 12,
    reunified_this_year: 1,
    aggregate_supporter_count: 87,
    needs: ['Medical care', 'Nutritional meals', 'Psychological support'],
    latitude: 6.0367,
    longitude: 80.2170,
    cover_color: 'from-peach-100 to-mint-100',
    bank_name: 'Seylan Bank',
    bank_account_name: 'Suwa Shakthi Home Account',
  }
];

const UPDATES = [
  {
    homeOriginalId: 'home-001',
    body: 'This month we celebrated the end of term with a small arts exhibition. The children displayed their paintings and handmade crafts in our common room. It was a beautiful afternoon — full of colour and laughter. We are so proud of every one of them.',
    moderation_status: 'approved',
    created_at: new Date('2026-07-08').toISOString(),
  },
  {
    homeOriginalId: 'home-002',
    body: 'The school term has started well. All 24 of our children are enrolled and attending regularly. We are especially proud of one of our older students, who earned the highest mark in class for mathematics.',
    moderation_status: 'approved',
    created_at: new Date('2026-07-05').toISOString(),
  },
];

async function seed() {
  console.log("Seeding Supabase Database...");

  for (const home of HOMES) {
    const { originalId, ...homeData } = home;
    
    // Insert home
    const { data: insertedHome, error: homeError } = await supabase
      .from('homes')
      .insert([homeData])
      .select('id')
      .single();

    if (homeError) {
      console.error(`Error inserting home ${home.name}:`, homeError);
      continue;
    }

    console.log(`Inserted home: ${home.name} with ID ${insertedHome.id}`);

    // Insert updates for this home
    const homeUpdates = UPDATES.filter(u => u.homeOriginalId === originalId);
    for (const update of homeUpdates) {
      const { homeOriginalId, ...updateData } = update;
      const { error: updateError } = await supabase
        .from('updates')
        .insert([{ ...updateData, home_id: insertedHome.id }]);
      
      if (updateError) {
        console.error(`Error inserting update for ${home.name}:`, updateError);
      }
    }
  }

  console.log("Seeding complete!");
}

seed().catch(console.error);
