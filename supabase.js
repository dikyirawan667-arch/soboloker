
// KONFIGURASI SUPABASE SOB OLOKER

const SUPABASE_URL = "https://tvwxjifrlyswstmewumi.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_423ueXY0YO_U8Nzl2kniJg_ZcC49v-G";

// Membuat koneksi database
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Koneksi Supabase berhasil disiapkan!");
