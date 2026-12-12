import { interiorMs } from "./interiors-ms.mjs";
import { programmeMs } from "./programme-ms.mjs";

const ui = {
  "Home": "Utama", "About Us": "Tentang Kami", "Our Pillars": "Teras Kami",
  "Programmes": "Program", "Partner with Us": "Jadi Rakan Kerjasama", "Contact": "Hubungi Kami",
  "Skip to content": "Langkau ke kandungan", "KITA SABAH home": "Laman utama KITA SABAH",
  "Main navigation": "Navigasi utama", "Footer navigation": "Navigasi pengaki", "Breadcrumb": "Jejak navigasi",
  "Privacy Notice": "Notis Privasi", "About KITA SABAH": "Tentang KITA SABAH",
  "An Aspiration for All Sabahans.": "Aspirasi untuk Seluruh Rakyat Sabah.",
  "Knowledge, technology and opportunity for Sabah communities.": "Ilmu, teknologi dan peluang untuk masyarakat Sabah.",
  "Find a programme": "Cari program", "Pillar": "Teras", "Audience": "Kumpulan sasaran",
  "All pillars": "Semua teras", "All audiences": "Semua kumpulan sasaran",
  "Browse programmes": "Lihat senarai program", "Make an enquiry": "Hantar pertanyaan",
  "Ask us about opportunities in your district.": "Tanya kami tentang peluang di daerah anda.",
  "Explore opportunities across our pillars for individuals, communities and organisations.": "Terokai peluang untuk individu, komuniti dan organisasi dalam setiap teras kami.",
  "Our five pillars": "Lima teras kami",
  "Community-led focus areas to strengthen people, knowledge, opportunity and innovation for Sabah.": "Bidang tumpuan yang diterajui komuniti untuk membangunkan potensi insan, memperluas ilmu dan peluang serta menggalakkan inovasi di Sabah.",
  "Our approach": "Pendekatan kami", "Knowledge": "Ilmu", "Technology": "Teknologi", "Aspiration": "Aspirasi",
  "Education and lifelong learning.": "Pendidikan dan pembelajaran sepanjang hayat.",
  "Digital skills for everyday life.": "Kemahiran digital untuk kehidupan seharian.",
  "Confidence to shape a better future.": "Keyakinan untuk membina masa depan yang lebih baik.",
  "A facilitator speaks with residents at an open-air community workshop.": "Seorang fasilitator berbincang dengan penduduk dalam bengkel komuniti di ruang terbuka.",
  "We connect Sabah communities with knowledge, technology and opportunities to build a more resilient future.": "Kami menghubungkan masyarakat Sabah dengan ilmu, teknologi dan peluang untuk membina masa depan yang lebih berdaya tahan.",
  "For organisations": "Untuk organisasi", "For residents": "Untuk penduduk",
  "Partner with us": "Jadi rakan kerjasama", "Propose a partnership": "Cadangkan kerjasama",
  "Collaborate to expand opportunities and create greater impact for Sabah communities.": "Bekerjasama untuk membuka lebih banyak peluang dan membawa manfaat kepada masyarakat Sabah.",
  "Share a community need": "Kongsi keperluan komuniti", "Contact us": "Hubungi kami",
  "Tell us about a local challenge or opportunity in your area. Your input helps shape our efforts.": "Beritahu kami tentang cabaran atau peluang di kawasan anda. Pandangan anda membantu kami merancang usaha seterusnya.",
  "2027 programme calendar": "Kalendar program 2027",
  "Explore the year’s planned workshops and community sessions in Sabah. Proposed dates, venues and participation details are subject to confirmation.": "Terokai bengkel dan sesi komuniti yang dirancang di Sabah sepanjang tahun ini. Tarikh, tempat dan butiran penyertaan masih menunggu pengesahan.",
  "Months of 2027": "Bulan dalam tahun 2027", "Previous month": "Bulan sebelumnya", "Next month": "Bulan seterusnya",
  "Women": "Wanita", "Children & tech": "Kanak-kanak dan teknologi", "Youth & careers": "Belia dan kerjaya", "Community research": "Penyelidikan komuniti", "Social innovation": "Inovasi sosial",
  "Apply filters": "Gunakan penapis", "Clear filters": "Kosongkan penapis", "Register": "Daftar",
  "No programmes match this month and selection.": "Tiada program yang sepadan dengan bulan dan pilihan ini.",
  "No programmes match these filters.": "Tiada program yang sepadan dengan penapis ini.",
  "Show all pillars and audiences": "Paparkan semua teras dan kumpulan sasaran",
  "What You’ll Practise": "Kemahiran yang akan anda latih", "What You’ll Take Away": "Hasil pembelajaran anda",
  "Who can take part": "Siapa yang boleh menyertai", "Programme overview": "Gambaran keseluruhan program",
  "Programme outcomes": "Hasil program", "Programme details": "Butiran program", "Ask about this programme": "Tanya tentang program ini",
  "Open": "Dibuka", "Closed": "Ditutup", "Upcoming": "Akan datang", "Completed": "Selesai", "Proposed": "Dicadangkan",
  "Sabah community NGO for skills, technology and opportunity": "NGO komuniti Sabah untuk kemahiran, teknologi dan peluang",
  "KITA SABAH connects Sabahans with education, entrepreneurship, digital learning and community development programmes across Sabah, Malaysia.": "KITA SABAH menghubungkan rakyat Sabah dengan program pendidikan, keusahawanan, pembelajaran digital dan pembangunan komuniti di seluruh Sabah, Malaysia.",
  "Learn about the purpose, vision and mission of this community-driven NGO serving Sabah.": "Kenali tujuan, visi dan misi NGO yang diterajui masyarakat untuk berkhidmat kepada rakyat Sabah.",
  "Our five community development pillars": "Lima teras pembangunan komuniti kami",
  "Explore women’s economic independence, children’s technology education, youth careers, community research and social innovation in Sabah.": "Terokai kemandirian ekonomi wanita, pendidikan teknologi kanak-kanak, kerjaya belia, penyelidikan komuniti dan inovasi sosial di Sabah.",
  "Community programmes in Sabah": "Program komuniti di Sabah",
  "Browse Sabah community programmes by pillar and audience, or ask about opportunities in your district.": "Cari program komuniti Sabah mengikut teras dan kumpulan sasaran, atau tanya tentang peluang di daerah anda.",
  "Partner with KITA SABAH": "Jalin kerjasama dengan KITA SABAH",
  "Propose a collaboration in Sabah through workshops, skills training, community research or technology education.": "Cadangkan kerjasama di Sabah melalui bengkel, latihan kemahiran, penyelidikan komuniti atau pendidikan teknologi.",
  "Contact KITA SABAH": "Hubungi KITA SABAH",
  "Ask about a programme, propose a partnership or share a local community need in Sabah.": "Tanya tentang program, cadangkan kerjasama atau kongsikan keperluan komuniti setempat di Sabah.",
  "Find out what information the enquiry form collects, how it is used and how to contact KITA SABAH.": "Ketahui maklumat yang dikumpul melalui borang pertanyaan, cara maklumat itu digunakan dan cara menghubungi KITA SABAH.",
  "Page not found": "Halaman tidak ditemui", "Find the KITA SABAH homepage or browse community programmes.": "Kembali ke laman utama KITA SABAH atau lihat senarai program komuniti.",
  "Digital skills workshop · Illustrative programme": "Bengkel kemahiran digital · Contoh program",
  "Preview the information a community programme will provide. This is an illustrative example.": "Lihat contoh maklumat yang akan disediakan bagi sesuatu program komuniti.",
  "Skills training, enterprise development and financial literacy for single mothers and women in Sabah.": "Latihan kemahiran, pembangunan perniagaan dan celik kewangan untuk ibu tunggal dan wanita di Sabah.",
  "Digital literacy, AI awareness and technology education for school students in Sabah.": "Literasi digital, kesedaran tentang AI dan pendidikan teknologi untuk murid sekolah di Sabah.",
  "Career guidance, vocational skills and employment readiness for young people in Sabah.": "Bimbingan kerjaya, kemahiran vokasional dan persediaan bekerja untuk belia di Sabah.",
  "Learn how community needs assessments can inform practical local programmes in Sabah.": "Ketahui bagaimana penilaian keperluan komuniti dapat membantu merancang program setempat di Sabah.",
  "Explore social entrepreneurship, sustainable projects and technology-driven solutions in Sabah.": "Terokai keusahawanan sosial, projek mampan dan penyelesaian berasaskan teknologi di Sabah.",
  "Please use the enquiry form.": "Sila gunakan borang pertanyaan.",
  "The enquiry service has not opened yet.": "Perkhidmatan pertanyaan belum dibuka.",
  "Please use the enquiry form on this website.": "Sila gunakan borang pertanyaan di laman ini.",
  "Please wait a minute before trying again.": "Sila tunggu sebentar sebelum mencuba lagi.",
  "Please shorten your message.": "Sila pendekkan mesej anda.", "Invalid form data.": "Maklumat borang tidak sah.",
  "Enter a topic, a valid reply email and a message.": "Masukkan topik, alamat e-mel yang sah dan mesej anda.",
  "Reload the form and try again.": "Muat semula borang dan cuba lagi.",
  "Please refresh and submit your edited message.": "Sila muat semula halaman dan hantar mesej yang telah disunting.",
  "Thank you. Your enquiry has reached the KITA SABAH team.": "Terima kasih. Pasukan KITA SABAH telah menerima pertanyaan anda.",
  "Thank you. Your enquiry has reached our team.": "Terima kasih. Pasukan kami telah menerima pertanyaan anda.",
  "Check the topic field.": "Semak ruangan topik.",
  "Check the email field.": "Semak ruangan e-mel.",
  "Check the message field.": "Semak ruangan mesej.",
  "Check the context field.": "Semak ruangan konteks pertanyaan.",
  "Check the name field.": "Semak ruangan nama.",
  "Check the organisation field.": "Semak ruangan organisasi.",
};
const phrases = new Map([...interiorMs, ...programmeMs, ...Object.entries(ui)]);
const monthNames = new Map();
for (let i = 0; i < 12; i++) {
  const date = new Date(Date.UTC(2027, i, 1));
  const name = date.toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
  const ms = date.toLocaleString("ms-MY", { month: "long", timeZone: "UTC" });
  monthNames.set(name, ms);
  phrases.set(name, ms);
  phrases.set(name.slice(0,3),date.toLocaleString("ms-MY",{month:"short",timeZone:"UTC"}));
  phrases.set("In "+name, "Pada bulan "+ms);
  phrases.set(name+" calendar","Kalendar "+ms);
  phrases.set(name+" 2027",ms+" 2027");
}
for (const [i, day] of ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].entries()) {
  phrases.set(day,["Isn","Sel","Rab","Kha","Jum","Sab","Aha"][i]);
}
export function malay(value) {
  const text = value.trim();
  let result = phrases.get(text);
  if (!result && text.includes(" · ")) result = text.split(" · ").map(malay).join(" · ");
  if (!result && text.endsWith(" in Sabah")) result = malay(text.slice(0,-9))+" di Sabah";
  if (!result) {
    const date = /^(\d{1,2}) ([A-Za-z]+)( \d{4})?(?:, (.+))?$/.exec(text);
    if (date && monthNames.has(date[2])) result = date[1]+" "+monthNames.get(date[2])+(date[3]||"")+(date[4]?", "+date[4].split(", ").map(malay).join(", "):"");
    const retention = /^We retain enquiry information for (\d+) days\.$/.exec(text);
    if (retention) result = "Kami menyimpan maklumat pertanyaan selama "+retention[1]+" hari.";
    if (text.startsWith("Registration deadline (Sabah time): ")) result = text.replace("Registration deadline (Sabah time)", "Tarikh tutup pendaftaran (waktu Sabah)");
  }
  return result ? value.replace(text, () => result) : value;
}

// Templates escape text before it reaches the streaming HTML parser.
const entities = {amp:"&", lt:"<", gt:">", quot:'"', "#39":"'"};
const decode = s => s.replace(/&(amp|lt|gt|quot|#39);/g,(_,k)=>entities[k]);
export function localiseBody(response) {
  let buffer = "";
  return new HTMLRewriter().on("body", {text(chunk) {
    buffer += chunk.text;
    if (!chunk.lastInTextNode) {chunk.remove(); return;}
    chunk.replace(malay(decode(buffer)));
    buffer = "";
  }}).on("body *", {element(el) {
    for (const key of ["aria-label","alt","placeholder","title"]) {
      const value = el.getAttribute(key);
      if (value) el.setAttribute(key, malay(decode(value)));
    }
    for (const key of ["href","action"]) {
      const url = el.getAttribute(key);
      if (!el.hasAttribute("hreflang") && /^\/(?!\/)/.test(url || "")) el.setAttribute(key, "/ms"+url);
    }
    if (el.tagName === "input" && el.getAttribute("name") === "context") {
      const value = el.getAttribute("value");
      if (value) el.setAttribute("value",malay(decode(value)));
    }
  }}).transform(response);
}
