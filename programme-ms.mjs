import { plan2027 } from "./plan-2027.mjs";
import { pillars } from "./common.mjs";

// Exact source strings keep staff-authored changes independent of the translated 2027 curriculum.
export const programmeMs = new Map([
  // Shared public programme properties
  ["Adult learners", "Pelajar dewasa"],
  ["Single mothers and women", "Ibu tunggal dan wanita"],
  ["School students", "Murid sekolah"],
  ["Youth and jobseekers", "Belia dan pencari kerja"],
  ["Community members", "Ahli komuniti"],
  ["Small entrepreneurs", "Usahawan kecil"],
  ["Low-income families", "Keluarga berpendapatan rendah"],
  ["Rural and underserved communities", "Komuniti luar bandar dan yang kurang mendapat perkhidmatan"],
  ["Women Empowerment", "Pemerkasaan Wanita"],
  ["Children & Technology", "Kanak-kanak dan Teknologi"],
  ["Youth & Career Development", "Belia dan Pembangunan Kerjaya"],
  ["Sabah Community Research & Solutions", "Penyelidikan dan Penyelesaian Komuniti Sabah"],
  ["Community Innovation & Social Development", "Inovasi Komuniti dan Pembangunan Sosial"],
  ["Proposed", "Dicadangkan"],
  ["Upcoming", "Akan datang"],
  ["Open", "Dibuka"],
  ["Closed", "Ditutup"],
  ["Completed", "Selesai"],
  ["Sabah · venue to be confirmed", "Sabah · lokasi akan disahkan"],
  ["To be confirmed", "Akan disahkan"],
  ["Single mothers and women. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Ibu tunggal dan wanita. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],
  ["Rural and underserved communities. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Komuniti luar bandar dan yang kurang mendapat perkhidmatan. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],
  ["School students. Beginners are welcome. A parent, guardian or teacher can enquire on behalf of a child.", "Murid sekolah. Peserta tanpa pengalaman juga dialu-alukan. Ibu bapa, penjaga atau guru boleh membuat pertanyaan bagi pihak kanak-kanak."],
  ["Youth and jobseekers. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Belia dan pencari kerja. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],
  ["Low-income families. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Keluarga berpendapatan rendah. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],
  ["Small entrepreneurs. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Usahawan kecil. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],
  ["Community members. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Ahli komuniti. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],
  ["Adult learners. Beginners are welcome. Ask about participation and access arrangements before making travel plans.", "Pelajar dewasa. Peserta tanpa pengalaman juga dialu-alukan. Sila tanya tentang penyertaan dan kemudahan akses sebelum merancang perjalanan."],

  // 2027-01-09
  ["From skills to a first sale", "Daripada kemahiran kepada jualan pertama"],
  ["Choose a product or service you can test from home.", "Pilih produk atau perkhidmatan yang boleh anda cuba tawarkan dari rumah."],
  ["A first sale can start with something you already know how to do, such as altering a garment or preparing a small batch of food. Work from your available time, equipment and transport to choose an offer you can test with one customer before buying stock.", "Untuk jualan pertama, mulakan dengan kemahiran yang anda sudah ada, seperti mengubah suai pakaian atau menyediakan makanan dalam kuantiti kecil. Pertimbangkan masa, peralatan dan pengangkutan yang ada. Pilih satu tawaran yang boleh dicuba dengan seorang pelanggan sebelum membeli stok."],
  ["List three skills you use at home or in the community. Pair each with a possible customer and a problem that customer wants solved.", "Senaraikan tiga kemahiran yang anda gunakan di rumah atau dalam komuniti. Bagi setiap kemahiran, kenal pasti bakal pelanggan dan masalah yang ingin mereka selesaikan."],
  ["Interview a partner as a potential customer. Ask when they last bought something similar, what mattered to them and how they collected it.", "Minta rakan berlakon sebagai bakal pelanggan. Tanya bila kali terakhir mereka membeli sesuatu yang serupa, apa yang mereka utamakan dan bagaimana mereka mengambil pesanan."],
  ["Sketch a one-order trial. Set the quantity, materials budget, collection arrangement and one question to ask after delivery.", "Rancang percubaan untuk satu pesanan. Tetapkan kuantiti, belanjawan bahan, cara pengambilan dan satu soalan untuk ditanya selepas pesanan diserahkan."],
  ["A one-page first-sale plan with a specific offer, customer and spending limit.", "Pelan jualan pertama satu halaman yang menyatakan tawaran, pelanggan sasaran dan had perbelanjaan."],
  ["A short conversation guide and a decision rule for repeating, changing or stopping the trial.", "Panduan perbualan ringkas dan kriteria untuk memutuskan sama ada hendak mengulangi, mengubah atau menghentikan percubaan."],

  // 2027-01-23
  ["Village listening circles", "Sesi mendengar suara penduduk kampung"],
  ["Practise gathering priorities from neighbours who seldom attend public meetings.", "Berlatih mengenal pasti keutamaan jiran yang jarang menghadiri mesyuarat awam."],
  ["A meeting dominated by familiar voices can overlook people who work shifts, care for relatives or have difficulty travelling. Practise facilitating a small listening circle so that quieter perspectives can influence which local priority gets discussed next.", "Apabila orang yang sama sering bersuara dalam mesyuarat, pandangan pekerja syif, penjaga ahli keluarga dan penduduk yang sukar bergerak mungkin terlepas pandang. Berlatih mengendalikan perbincangan kumpulan kecil supaya pandangan yang jarang didengari turut menentukan isu setempat yang dibincangkan selepas itu."],
  ["Map who is usually present at a village meeting and who is missing. Suggest invitation methods and meeting arrangements that could reach two missing groups.", "Kenal pasti siapa yang biasanya hadir dalam mesyuarat kampung dan siapa yang jarang hadir. Cadangkan cara menjemput dan mengatur pertemuan yang sesuai untuk dua kumpulan yang jarang hadir."],
  ["Take turns as facilitator, participant and observer. Practise an open question, a neutral follow-up and an invitation to pass.", "Bergilir sebagai pemudah cara, peserta dan pemerhati. Berlatih mengemukakan soalan terbuka, membuat susulan secara neutral dan memberi peserta pilihan untuk tidak menjawab."],
  ["Group anonymous comments by theme, keep dissenting views visible, and read the summary back to check whether the group recognises what it said.", "Kumpulkan komen tanpa nama mengikut tema dan catat juga pandangan yang berbeza. Bacakan semula ringkasan untuk memastikan ia menggambarkan apa yang disampaikan oleh kumpulan."],
  ["A listening-circle guide with opening words, questions and a closing check.", "Panduan sesi mendengar yang merangkumi kata pembukaan, soalan dan semakan bersama sebelum bersurai."],
  ["An anonymous priority map that distinguishes shared concerns from issues needing another conversation.", "Peta keutamaan tanpa nama yang membezakan kebimbangan bersama daripada isu yang memerlukan perbincangan lanjut."],

  // 2027-02-13
  ["Make a digital story", "Hasilkan cerita digital"],
  ["Turn a local story into a short illustrated digital book.", "Olah cerita setempat menjadi buku digital pendek yang berilustrasi."],
  ["Tell a short story about a familiar landscape, celebration or imaginary journey. Students explore how the picture, caption and spoken voice can each add a different part of the story. A facilitator supports planning and playback in a supervised group.", "Ceritakan kisah pendek tentang tempat yang anda kenali, suatu perayaan atau perjalanan khayalan. Murid meneroka cara gambar, kapsyen dan suara pencerita saling melengkapi. Pemudah cara membimbing kumpulan semasa merancang dan memainkan semula cerita."],
  ["Draw a beginning, a turning point and an ending on a storyboard, then tell it aloud to a partner to spot any missing scene.", "Lukis permulaan, titik perubahan dan penamat cerita pada papan cerita. Ceritakan kepada rakan untuk mengenal pasti babak yang tertinggal."],
  ["Build the pages with original drawings or permitted images. Add a short caption and credit the source of any borrowed artwork.", "Susun halaman dengan lukisan sendiri atau imej yang dibenarkan penggunaannya. Tambah kapsyen pendek dan nyatakan sumber bagi karya orang lain."],
  ["Record a narration and listen back without looking at the screen. Adjust pacing or wording wherever the listener loses the story.", "Rakam penceritaan dan dengar semula tanpa melihat skrin. Laraskan rentak atau pilihan perkataan pada bahagian yang sukar diikuti oleh pendengar."],
  ["A short illustrated digital book with captions, narration and credits.", "Buku digital pendek berilustrasi yang dilengkapi kapsyen, rakaman suara dan penghargaan sumber."],
  ["A reusable storyboard and a simple check for clear audio and safe sharing.", "Papan cerita yang boleh digunakan semula serta panduan ringkas untuk menyemak kejelasan audio dan berkongsi cerita dengan selamat."],

  // 2027-02-20
  ["Build your first CV", "Sediakan CV pertama anda"],
  ["Translate school, volunteer and informal work into a clear CV.", "Susun pengalaman di sekolah, kerja sukarela dan pekerjaan tidak formal dalam CV yang jelas."],
  ["A first CV can show useful experience gained at school, in a family business or through volunteering. Start with a sample entry-level vacancy and turn everyday responsibilities into specific examples an employer can understand.", "CV pertama boleh menonjolkan pengalaman berguna daripada aktiviti sekolah, perniagaan keluarga atau kerja sukarela. Gunakan contoh iklan jawatan peringkat permulaan untuk menerangkan tanggungjawab harian anda melalui contoh khusus yang mudah difahami majikan."],
  ["Underline the tasks in a vacancy and match two requirements to things you have actually done.", "Gariskan tugas dalam iklan jawatan dan padankan dua syaratnya dengan perkara yang pernah anda lakukan."],
  ["Rewrite a vague statement such as ‘helped at events’ to explain your task, how you carried it out and the result.", "Tulis semula kenyataan umum seperti “membantu semasa acara”. Terangkan tugas anda, cara anda melaksanakannya dan hasilnya."],
  ["Arrange the strongest examples on one page and ask a partner to find evidence for the vacancy’s requirements in a quick read.", "Susun contoh yang paling meyakinkan pada satu halaman. Minta rakan membaca sepintas lalu dan mencari bukti bahawa anda memenuhi syarat jawatan."],
  ["An editable first CV organised around one vacancy.", "CV pertama yang boleh disunting dan disusun mengikut keperluan satu jawatan."],
  ["A checklist for tailoring the next application, checking contact details and choosing a clear file name.", "Senarai semak untuk menyesuaikan CV bagi permohonan seterusnya, menyemak maklumat hubungan dan memilih nama fail yang jelas."],

  // 2027-02-27
  ["Repair and reuse studio", "Bengkel baik pulih dan guna semula"],
  ["Design a low-cost repair or reuse idea using everyday materials.", "Rancang cara membaiki atau menggunakan semula barangan harian dengan kos rendah."],
  ["Explore how a worn household item can be repaired or repurposed with inexpensive materials. A torn fabric bag or a damaged storage box provides a manageable example for comparing the effort of repair, reuse and replacement.", "Terokai cara membaiki barangan rumah yang sudah lusuh atau memberinya kegunaan baharu dengan bahan yang murah. Gunakan contoh seperti beg kain koyak atau kotak simpanan rosak untuk membandingkan usaha yang diperlukan bagi membaiki, menggunakan semula atau menggantikannya."],
  ["Examine an example item and identify which parts still work. Compare the materials, tools and time each repair or reuse option needs.", "Periksa satu barang contoh dan kenal pasti bahagian yang masih berfungsi. Bandingkan bahan, alat dan masa yang diperlukan bagi setiap pilihan baik pulih atau guna semula."],
  ["Sketch a modification and build a small version using fabric, card or other everyday craft materials.", "Lakarkan perubahan yang dicadangkan. Bina model kecil dengan kain, kadbod atau bahan kraf yang mudah didapati."],
  ["Test the modified item against its intended job and record one weakness. Revise the design and photograph or draw the steps in order.", "Uji sama ada barang yang diubah suai dapat digunakan seperti yang dirancang dan catat satu kelemahan. Perbaik reka bentuk, kemudian rakam atau lukis langkahnya mengikut turutan."],
  ["A tested repair or reuse prototype and a short materials list.", "Prototaip baik pulih atau guna semula yang telah diuji serta senarai ringkas bahan."],
  ["An illustrated instruction sheet another household can try and adapt.", "Helaian panduan bergambar yang boleh dicuba dan disesuaikan oleh keluarga lain."],

  // 2027-03-13
  ["Pricing for a small business", "Penetapan harga untuk perniagaan kecil"],
  ["Work out a selling price that accounts for materials, time and overheads.", "Kira harga jualan dengan mengambil kira bahan, masa dan kos operasi."],
  ["Work through the economics of a small market order, including costs that disappear from a quick mental estimate. Use an example batch and then apply the method to a product of your choice, keeping the difference between revenue and what remains after costs visible.", "Teliti pengiraan kos satu pesanan kecil di pasar, termasuk kos yang mudah tertinggal apabila mengira secara kasar. Gunakan satu kelompok produk sebagai contoh, kemudian cuba kaedah yang sama pada produk pilihan anda. Bezakan hasil jualan daripada baki selepas ditolak kos."],
  ["Separate batch costs such as ingredients and packaging from shared expenses such as stall rental. Assign a value to preparation time.", "Asingkan kos bagi satu kelompok produk, seperti bahan dan pembungkusan, daripada perbelanjaan bersama seperti sewa gerai. Berikan nilai kepada masa penyediaan."],
  ["Divide the batch cost by saleable units and compare the amount left at two possible selling prices.", "Bahagikan kos kelompok dengan bilangan unit yang boleh dijual. Bandingkan baki yang tinggal pada dua harga jualan yang berbeza."],
  ["Change one assumption at a time, including a smaller order, unsold units or a rise in packaging costs. Identify which change has the greatest effect.", "Ubah satu andaian pada satu-satu masa, misalnya pesanan lebih kecil, unit tidak terjual atau kenaikan kos pembungkusan. Kenal pasti perubahan yang memberikan kesan paling besar."],
  ["A reusable costing sheet with quantities, time, shared costs and saleable yield.", "Lembaran pengiraan kos yang boleh digunakan semula, lengkap dengan kuantiti, masa, kos bersama dan bilangan unit yang boleh dijual."],
  ["Two price scenarios and a note explaining when the price or batch size needs reviewing.", "Dua senario harga dan catatan tentang bila harga atau saiz kelompok perlu disemak semula."],

  // 2027-03-27
  ["Internet detectives", "Detektif internet"],
  ["Learn to check a claim before sharing it online.", "Belajar menyemak sesuatu dakwaan sebelum berkongsinya dalam talian."],
  ["Investigate a surprising headline or photograph using prepared classroom examples. Students practise finding the original source, checking dates and deciding what can reasonably be said when the evidence is incomplete.", "Siasat tajuk berita atau gambar yang mengejutkan menggunakan contoh yang disediakan di kelas. Murid berlatih mencari sumber asal, menyemak tarikh dan menentukan perkara yang boleh disimpulkan apabila bukti masih belum lengkap."],
  ["Compare two versions of a headline and underline the exact claim each makes. Separate the claim from words designed to attract attention.", "Bandingkan dua versi tajuk berita dan gariskan dakwaan khusus dalam setiap tajuk. Bezakan dakwaan itu daripada perkataan yang digunakan untuk menarik perhatian."],
  ["Follow the image credit and caption in the example materials. Check who first published the image, where it was taken and whether the date fits.", "Teliti sumber gambar dan kapsyen dalam bahan contoh. Semak siapa yang mula-mula menerbitkan gambar tersebut, di mana gambar itu diambil dan sama ada tarikhnya sepadan."],
  ["Use a second source to support or question the claim, then explain your sharing decision to a classmate or trusted adult.", "Gunakan sumber kedua untuk menyokong atau mempersoalkan dakwaan tersebut. Terangkan kepada rakan sekelas atau orang dewasa yang dipercayai sama ada anda akan berkongsinya dan mengapa."],
  ["A classroom fact-check card covering source, date, context and corroboration.", "Kad semakan fakta untuk kelas yang merangkumi sumber, tarikh, konteks dan pengesahan melalui sumber lain."],
  ["A worked example showing how to explain uncertainty before sharing a post.", "Contoh cara menerangkan perkara yang masih belum pasti sebelum berkongsi sesuatu hantaran."],

  // 2027-04-10
  ["Interview practice lab", "Bengkel latihan temu duga"],
  ["Build confidence answering entry-level interview questions.", "Bina keyakinan menjawab soalan temu duga bagi jawatan peringkat permulaan."],
  ["Use a sample entry-level role to practise speaking about an experience clearly under interview conditions. Participants work in pairs, try an answer twice and use specific listener feedback to improve the second attempt.", "Gunakan contoh jawatan peringkat permulaan untuk berlatih menceritakan pengalaman dengan jelas dalam suasana temu duga. Secara berpasangan, cuba jawab soalan yang sama dua kali. Gunakan maklum balas khusus daripada pendengar untuk memperbaik percubaan kedua."],
  ["Choose a task from school, work or volunteering and arrange the example into situation, action and result.", "Pilih satu tugas daripada aktiviti sekolah, pekerjaan atau kerja sukarela. Susun contoh tersebut mengikut situasi, tindakan dan hasil."],
  ["Take turns interviewing and answering. Practise a short introduction, a question about teamwork and a follow-up asking for more detail.", "Bergilir sebagai penemu duga dan calon. Berlatih memperkenalkan diri secara ringkas, menjawab soalan tentang kerja berpasukan dan mengajukan soalan susulan untuk mendapatkan butiran."],
  ["Review what the interviewer understood, repeat the least clear answer and prepare one question about the role or working arrangements.", "Semak apa yang difahami oleh penemu duga, ulang jawapan yang paling kurang jelas dan sediakan satu soalan tentang jawatan atau aturan kerja."],
  ["Two interview examples in your own words and a concise opening introduction.", "Dua contoh jawapan temu duga dalam kata-kata sendiri serta pengenalan diri yang ringkas."],
  ["A personal practice note identifying one change to make before the next interview.", "Catatan latihan peribadi yang mengenal pasti satu perkara untuk diperbaik sebelum temu duga seterusnya."],

  // 2027-04-17
  ["Map access to community services", "Petakan akses kepada perkhidmatan komuniti"],
  ["Identify practical barriers to reaching learning and employment services.", "Kenal pasti halangan untuk mendapatkan perkhidmatan pembelajaran dan pekerjaan."],
  ["A training centre can be close on a map and still be difficult to reach. Trace a fictional resident’s journey from hearing about an opportunity to arriving at the service, paying attention to cost, opening times, transport connections and missing information.", "Pusat latihan mungkin kelihatan dekat pada peta tetapi sukar untuk dikunjungi. Susuri perjalanan seorang penduduk rekaan dari saat mendapat tahu tentang peluang itu hingga tiba di tempat perkhidmatan. Perhatikan kos, waktu operasi, sambungan pengangkutan dan maklumat yang belum tersedia."],
  ["Mark services and public landmarks on a paper map. Draw two possible routes and estimate the stages of each journey.", "Tandakan tempat perkhidmatan dan mercu tanda awam pada peta kertas. Lukis dua laluan yang mungkin digunakan dan anggarkan peringkat bagi setiap perjalanan."],
  ["Walk through a scenario such as reaching a class after work. Flag where waiting, cost, timing or unclear directions could prevent attendance.", "Teliti satu situasi, seperti menghadiri kelas selepas bekerja. Tandakan bahagian perjalanan yang mungkin menghalang kehadiran kerana tempoh menunggu, kos, jadual atau arah yang kurang jelas."],
  ["Distinguish assumptions from observations and agree on one question to check with a service provider or community group.", "Bezakan andaian daripada pemerhatian dan persetujui satu soalan untuk disemak dengan penyedia perkhidmatan atau kumpulan komuniti."],
  ["An annotated access map using public landmarks and approximate routes.", "Peta akses beranotasi yang menggunakan mercu tanda awam dan anggaran laluan."],
  ["A prioritised barrier and a follow-up question that can be checked without recording personal addresses.", "Satu halangan utama dan soalan susulan yang boleh disemak tanpa merekodkan alamat individu."],

  // 2027-04-24
  ["Ideas into prototypes", "Daripada idea kepada prototaip"],
  ["Test a small community improvement before seeking funding.", "Uji penambahbaikan kecil dalam komuniti sebelum memohon pembiayaan."],
  ["Turn a small community improvement into something a neighbour can try before the group commits money or materials. A new sign, noticeboard layout or activity sign-up process provides a concrete way to test whether the idea makes someone’s task easier.", "Jadikan satu idea penambahbaikan sebagai sesuatu yang boleh dicuba oleh jiran sebelum kumpulan membelanjakan wang atau menggunakan bahan. Papan tanda baharu, susun atur papan kenyataan atau cara mendaftar aktiviti boleh digunakan untuk menguji sama ada idea itu memudahkan urusan seseorang."],
  ["Describe one user, one task and what a successful attempt would look like. Sketch two ways of helping that user.", "Huraikan seorang pengguna, satu tugas dan tanda bahawa tugas itu berjaya dilakukan. Lakarkan dua cara untuk membantu pengguna tersebut."],
  ["Build a paper version and invite three people to try the task without coaching. Note where they pause, ask a question or take an unexpected step.", "Bina model kertas dan jemput tiga orang mencuba tugas itu tanpa bimbingan. Catat bahagian yang membuat mereka terhenti, bertanya atau mengambil langkah yang tidak dijangka."],
  ["Change the most troublesome part and repeat the task. Compare the second attempt with the first before deciding what to build next.", "Ubah bahagian yang paling menyukarkan pengguna dan ulangi tugas tersebut. Bandingkan percubaan kedua dengan yang pertama sebelum memilih perkara yang hendak dibina seterusnya."],
  ["A paper prototype revised after observation.", "Prototaip kertas yang telah diperbaik berdasarkan pemerhatian."],
  ["A test log recording the task, the main difficulty, the change and the next question.", "Catatan ujian yang merekodkan tugas, kesukaran utama, perubahan dan soalan seterusnya."],

  // 2027-05-08
  ["A household cash-flow calendar", "Kalendar aliran tunai isi rumah"],
  ["Plan for irregular income and predictable household costs.", "Rancang perbelanjaan tetap isi rumah apabila pendapatan tidak menentu."],
  ["Practise planning a month when household income arrives at different times and bills still have fixed due dates. A fictional household lets everyone work through the same example without sharing private financial information.", "Berlatih merancang sebulan apabila pendapatan isi rumah diterima pada waktu yang berbeza tetapi tarikh akhir bayaran bil tetap sama. Contoh keluarga rekaan membolehkan semua peserta membuat latihan yang sama tanpa berkongsi maklumat kewangan peribadi."],
  ["Mark expected income and due dates on a weekly calendar, distinguishing known amounts from estimates.", "Tandakan jangkaan pendapatan dan tarikh akhir bayaran pada kalendar mingguan. Bezakan jumlah yang sudah diketahui daripada anggaran."],
  ["Carry a running balance from one week to the next. Mark the first week when available cash would fall short of planned expenses.", "Bawa baki tunai dari satu minggu ke minggu berikutnya. Tandakan minggu pertama apabila tunai yang ada tidak mencukupi untuk perbelanjaan yang dirancang."],
  ["Try changes to the timing of flexible purchases and compare a normal week with a late-payment scenario.", "Cuba ubah tarikh pembelian yang boleh ditangguhkan. Bandingkan minggu biasa dengan keadaan apabila pendapatan lewat diterima."],
  ["A worked cash-flow calendar showing the effect of timing across a month.", "Contoh kalendar aliran tunai yang menunjukkan kesan masa penerimaan dan pembayaran wang sepanjang sebulan."],
  ["A blank weekly template with space to update estimates when actual amounts arrive.", "Templat mingguan kosong dengan ruang untuk mengemas kini anggaran apabila jumlah sebenar diketahui."],

  // 2027-05-22
  ["Code a Sabah nature quiz", "Bina kuiz alam Sabah dengan kod"],
  ["Use block-based coding to make an interactive quiz.", "Gunakan pengaturcaraan berasaskan blok untuk menghasilkan kuiz interaktif."],
  ["Build a short nature quiz that responds to a player’s choices. Students use familiar Sabah plants or landscapes as subject matter while learning how events, conditions and variables work together in a block-based program.", "Bina kuiz alam yang memberikan maklum balas mengikut pilihan pemain. Murid menggunakan tumbuhan atau landskap Sabah yang mereka kenali untuk mempelajari cara peristiwa, syarat dan pemboleh ubah berfungsi bersama dalam atur cara berasaskan blok."],
  ["Write three questions with checked answers and feedback that explains what the player can learn from each answer.", "Tulis tiga soalan. Semak jawapannya dan sediakan maklum balas yang menerangkan perkara yang boleh dipelajari oleh pemain daripada setiap jawapan."],
  ["Connect the start event, answer choices and score variable. Add a branch for each answer and a clear end screen.", "Hubungkan peristiwa mula, pilihan jawapan dan pemboleh ubah skor. Tambah satu cabang untuk setiap jawapan serta paparan penamat yang jelas."],
  ["Swap quizzes and test a correct answer, a wrong answer and a fresh start. Trace any unexpected score back to the responsible block.", "Bertukar kuiz dengan rakan. Uji jawapan betul, jawapan salah dan permainan baharu. Jika skor tidak seperti dijangka, jejaki blok yang menyebabkannya."],
  ["A playable nature quiz with explanatory feedback and a score that resets.", "Kuiz alam yang boleh dimainkan, dengan penerangan bagi jawapan dan skor yang ditetapkan semula apabila permainan bermula."],
  ["A small test sheet for checking branches and fixing mistakes in the next coding project.", "Helaian ujian ringkas untuk menyemak cabang dan membetulkan kesilapan dalam projek pengaturcaraan seterusnya."],

  // 2027-06-05
  ["Explore vocational pathways", "Terokai laluan latihan vokasional"],
  ["Compare practical training routes and entry requirements.", "Bandingkan laluan latihan praktikal dan syarat kemasukannya."],
  ["Learn to read vocational course information closely enough to decide which details need verification before applying. Compare example routes by the practical work involved, entry requirements, assessment, travel and possible progression.", "Pelajari cara meneliti maklumat kursus vokasional untuk menentukan butiran yang perlu disahkan sebelum memohon. Bandingkan contoh laluan berdasarkan kerja praktikal, syarat kemasukan, kaedah penilaian, perjalanan dan peluang melanjutkan latihan."],
  ["Choose a type of work you would like to try and identify the practical skills that role uses.", "Pilih jenis pekerjaan yang ingin anda cuba dan kenal pasti kemahiran praktikal yang digunakan dalam pekerjaan itu."],
  ["Compare two sample course descriptions in a table. Separate stated requirements from details the provider would need to confirm.", "Bandingkan dua contoh penerangan kursus dalam jadual. Bezakan syarat yang sudah dinyatakan daripada butiran yang masih perlu disahkan oleh penyedia latihan."],
  ["Draft a short enquiry asking about a missing requirement, equipment, accessibility, fees or travel, then decide which route to investigate first.", "Rangka pertanyaan ringkas tentang syarat yang belum jelas, peralatan, kemudahan akses, yuran atau perjalanan. Tentukan laluan yang ingin diterokai dahulu."],
  ["A shortlist of training routes linked to your interests and circumstances.", "Senarai pendek laluan latihan yang sesuai dengan minat dan keadaan anda."],
  ["A comparison sheet and a ready-to-adapt enquiry for a training provider.", "Helaian perbandingan dan contoh pertanyaan yang boleh disesuaikan untuk penyedia latihan."],

  // 2027-06-19
  ["Design a community needs survey", "Rangka tinjauan keperluan komuniti"],
  ["Turn a broad concern into a short, respectful survey.", "Olah kebimbangan umum menjadi tinjauan ringkas yang menghormati responden."],
  ["Design a short survey that can help a community group make one decision about access to learning. Work backwards from that decision so every question has a clear use and participants can answer without disclosing unnecessary personal details.", "Rangka tinjauan ringkas untuk membantu kumpulan komuniti membuat satu keputusan tentang akses kepada pembelajaran. Mulakan dengan keputusan itu supaya setiap soalan mempunyai tujuan yang jelas dan peserta boleh menjawab tanpa mendedahkan maklumat peribadi yang tidak diperlukan."],
  ["Write the decision the survey will inform. Remove questions whose answers would not change that decision.", "Nyatakan keputusan yang hendak dibuat berdasarkan tinjauan. Gugurkan soalan yang jawapannya tidak akan mempengaruhi keputusan tersebut."],
  ["Draft five neutral questions and test the answer choices for gaps, overlap and wording that assumes everyone has the same experience.", "Rangka lima soalan neutral. Semak pilihan jawapan untuk mengenal pasti pilihan yang tiada, bertindih atau mengandaikan semua orang mempunyai pengalaman yang sama."],
  ["Pilot the survey in pairs, note questions that need explanation and revise the introduction, choices and optional responses.", "Cuba tinjauan secara berpasangan. Catat soalan yang memerlukan penjelasan, kemudian semak pengenalan, pilihan jawapan dan soalan yang boleh dilangkau."],
  ["A five-question pilot survey with a plain-language introduction.", "Tinjauan rintis dengan lima soalan dan pengenalan yang mudah difahami."],
  ["A revision record and a plan for summarising responses without identifying households.", "Rekod pindaan dan rancangan untuk meringkaskan jawapan tanpa mengenal pasti isi rumah."],

  // 2027-06-26
  ["Community garden design lab", "Bengkel reka bentuk kebun komuniti"],
  ["Plan a shared growing space around local water and maintenance needs.", "Rancang kawasan penanaman bersama mengikut bekalan air dan keperluan penjagaan setempat."],
  ["Plan a small shared garden around the realities of a community site. Consider water access, paths, shade, maintenance time and the people who will use the plot before deciding how much to plant in the first trial.", "Rancang kebun kecil bersama berdasarkan keadaan sebenar tapak komuniti. Pertimbangkan sumber air, laluan, kawasan teduh, masa penjagaan dan pengguna kebun sebelum menentukan keluasan yang hendak ditanam dalam percubaan pertama."],
  ["Mark water points, walking routes and shaded areas on a site sketch. Set aside space for access and shared tools.", "Tandakan sumber air, laluan pejalan kaki dan kawasan teduh pada lakaran tapak. Sediakan ruang untuk keluar masuk dan menyimpan peralatan bersama."],
  ["Compare two watering arrangements by distance, materials and upkeep. Use the comparison to choose a manageable pilot area.", "Bandingkan dua cara penyiraman dari segi jarak, bahan dan penjagaan. Gunakan perbandingan itu untuk memilih kawasan percubaan yang mampu diurus."],
  ["Build a care rota and decide what to do when a volunteer is unavailable. Agree what the group will record during its first review.", "Sediakan jadual giliran penjagaan dan tentukan langkah jika sukarelawan tidak dapat hadir. Persetujui perkara yang akan dicatat oleh kumpulan semasa semakan pertama."],
  ["A labelled garden pilot plan and a low-cost materials estimate.", "Pelan kebun rintis berlabel serta anggaran kos bahan yang rendah."],
  ["A shared care rota with responsibilities and a review question for the group.", "Jadual giliran penjagaan bersama, senarai tanggungjawab dan satu soalan untuk semakan kumpulan."],

  // 2027-07-10
  ["Product photos with a phone", "Fotografi produk dengan telefon"],
  ["Create clear product images using daylight and a phone.", "Hasilkan gambar produk yang jelas menggunakan cahaya siang dan telefon."],
  ["Create a small set of product photographs that helps a buyer understand size, colour, finish and condition. Practise with daylight, a simple background and a phone, then pair the images with an accurate catalogue description.", "Hasilkan satu set gambar yang membantu pembeli memahami saiz, warna, kemasan dan keadaan produk. Berlatih menggunakan cahaya siang, latar yang ringkas dan telefon. Padankan gambar dengan keterangan produk yang tepat untuk katalog."],
  ["Compare an item near a window with the same item in direct light. Move the background and camera until the product edge and colour are clear.", "Bandingkan rupa barang yang diletakkan berhampiran tingkap dengan barang yang sama di bawah cahaya langsung. Ubah kedudukan latar dan kamera sehingga warna dan bentuk tepi produk kelihatan jelas."],
  ["Take a main view, a detail view and a scale view. Check the three photographs together for consistency and distracting objects.", "Ambil satu gambar utama, satu gambar jarak dekat dan satu gambar yang menunjukkan saiz sebenar secara perbandingan. Semak ketiga-tiganya untuk memastikan paparan konsisten dan tiada objek yang mengalih perhatian."],
  ["Crop and label the selected images, then write a caption stating materials, size and what is included. Ask a partner which purchasing question remains unanswered.", "Pangkas dan labelkan gambar pilihan. Tulis kapsyen yang menyatakan bahan, saiz dan apa yang disertakan. Tanya rakan perkara yang masih ingin diketahui sebelum membeli."],
  ["Three complementary product photographs and one catalogue caption.", "Tiga gambar produk yang saling melengkapi dan satu kapsyen katalog."],
  ["A repeatable shooting checklist for the next item in a small catalogue.", "Senarai semak penggambaran yang boleh digunakan semula untuk produk seterusnya dalam katalog kecil."],

  // 2027-07-24
  ["Understand AI together", "Fahami AI bersama-sama"],
  ["Explore what an AI tool can get right and where it can make mistakes.", "Terokai perkara yang boleh dijawab dengan tepat oleh alat AI dan kesilapan yang mungkin berlaku."],
  ["Explore why an AI-generated answer can sound confident even when a detail is wrong. Students use facilitator-prepared examples and familiar reference material to investigate a claim without entering personal information or creating individual accounts.", "Ketahui mengapa jawapan yang dijana kecerdasan buatan (AI) boleh kedengaran meyakinkan walaupun ada butiran yang salah. Murid menggunakan contoh yang disediakan oleh pemudah cara dan bahan rujukan yang biasa digunakan untuk menyiasat dakwaan tanpa memasukkan maklumat peribadi atau membuka akaun sendiri."],
  ["Read two prepared answers about a familiar topic. Highlight a claim that can be checked and a phrase that expresses uncertainty.", "Baca dua jawapan yang disediakan tentang topik yang biasa anda dengar. Tandakan satu dakwaan yang boleh disemak dan satu frasa yang menunjukkan ketidakpastian."],
  ["Compare the claims with a trusted classroom reference. Mark what is supported, what is inaccurate and what still needs help from an adult.", "Bandingkan dakwaan dengan sumber rujukan kelas yang dipercayai. Tandakan maklumat yang disokong, maklumat yang kurang tepat dan perkara yang masih memerlukan bantuan orang dewasa."],
  ["Rewrite an example question to remove identifying details and draw a poster showing when to check an answer or ask a trusted adult.", "Tulis semula soalan contoh dengan membuang butiran yang boleh mendedahkan identiti seseorang. Lukis poster yang menunjukkan bila jawapan perlu disemak atau bila perlu bertanya kepada orang dewasa yang dipercayai."],
  ["An annotated comparison of an AI answer and a reference source.", "Perbandingan beranotasi antara jawapan AI dengan sumber rujukan."],
  ["A class poster with practical habits for checking information and protecting privacy.", "Poster kelas yang menunjukkan amalan menyemak maklumat dan melindungi privasi."],

  // 2027-08-07
  ["Workplace communication practice", "Latihan komunikasi di tempat kerja"],
  ["Practise the messages and conversations used in a first job.", "Berlatih menulis mesej dan berbual dalam situasi pekerjaan pertama."],
  ["Practise the short exchanges that keep a first job running smoothly. Use a fictional team assignment to move between an email, a spoken clarification and a handover without losing the task, owner or deadline.", "Berlatih berkomunikasi secara ringkas supaya tugasan dalam pekerjaan pertama berjalan lancar. Gunakan tugasan pasukan rekaan untuk beralih daripada e-mel kepada penjelasan lisan dan serah tugas. Pastikan tugas, orang yang bertanggungjawab dan tarikh akhir kekal jelas."],
  ["Turn a vague request into a short email with a subject line, purpose, action and completion time.", "Tukar permintaan yang kabur kepada e-mel pendek dengan tajuk, tujuan, tindakan yang diperlukan dan waktu siap."],
  ["Role-play receiving two competing instructions. Ask a specific clarification question and repeat the agreed priority back.", "Lakonkan situasi menerima dua arahan yang bercanggah. Ajukan soalan khusus untuk mendapatkan penjelasan dan sebutkan semula keutamaan yang dipersetujui."],
  ["Deliver a one-minute handover covering work completed, a blocker and the next action. Ask the listener to restate what happens next.", "Buat serah tugas selama seminit yang merangkumi kerja siap, satu halangan dan tindakan seterusnya. Minta pendengar menjelaskan kembali apa yang perlu dibuat selepas itu."],
  ["An editable workplace email and a short handover outline.", "Contoh e-mel kerja yang boleh disunting dan rangka serah tugas yang ringkas."],
  ["A set of clarification phrases that help confirm responsibility and timing.", "Kumpulan frasa untuk mendapatkan penjelasan serta mengesahkan tanggungjawab dan tempoh masa."],

  // 2027-08-14
  ["Community evidence notebook", "Buku catatan bukti komuniti"],
  ["Record local observations in a format community groups can reuse.", "Rekodkan pemerhatian setempat dalam format yang boleh digunakan semula oleh kumpulan komuniti."],
  ["Build an evidence notebook a community group can use across several visits. Practise recording a specific observation and its limits so another reader can understand what was seen, where the information came from and what remains uncertain.", "Sediakan buku catatan bukti untuk digunakan oleh kumpulan komuniti sepanjang beberapa lawatan. Berlatih merekodkan pemerhatian khusus dan batasnya supaya pembaca memahami apa yang dilihat, dari mana maklumat diperoleh dan perkara yang masih belum pasti."],
  ["Rewrite sample notes to separate a direct observation, a reported experience and an interpretation.", "Tulis semula contoh catatan untuk membezakan pemerhatian langsung, pengalaman yang diceritakan oleh orang lain dan tafsiran penulis."],
  ["Complete a notebook entry with date, general setting, source type and confidence. Remove identifying details that are unnecessary for the question.", "Lengkapkan satu catatan dengan tarikh, gambaran umum tempat, jenis sumber dan tahap keyakinan terhadap maklumat. Buang butiran pengenalan diri yang tidak diperlukan untuk soalan kajian."],
  ["Compare two entries that appear to disagree. Record an alternative explanation and decide what further observation could resolve it.", "Bandingkan dua catatan yang kelihatan bercanggah. Catat penjelasan lain yang munasabah dan tentukan pemerhatian lanjut yang dapat menjelaskan perbezaannya."],
  ["A reusable evidence-entry template and two worked examples.", "Templat catatan bukti yang boleh digunakan semula beserta dua contoh lengkap."],
  ["A short factual summary with a clearly stated limitation and follow-up question.", "Ringkasan fakta yang menyatakan satu batasan dengan jelas dan satu soalan susulan."],

  // 2027-08-28
  ["Social enterprise canvas", "Kanvas perusahaan sosial"],
  ["Connect a small business idea to a measurable community benefit.", "Hubungkan idea perniagaan kecil dengan manfaat kepada komuniti yang boleh diukur."],
  ["Develop a small enterprise idea that can earn income while delivering a defined community benefit. Distinguish the person paying for the service from the person benefiting, then test whether the pilot can keep its financial and social promises.", "Kembangkan idea perusahaan kecil yang boleh menjana pendapatan sambil memberikan manfaat khusus kepada komuniti. Bezakan pihak yang membayar untuk perkhidmatan dengan pihak yang menerima manfaat. Kemudian uji sama ada projek rintis mampu mencapai sasaran kewangan dan sosialnya."],
  ["Map the customer, beneficiary and partner for an example service. Write one benefit each group has reason to value.", "Kenal pasti pelanggan, penerima manfaat dan rakan kerjasama bagi satu contoh perkhidmatan. Tuliskan satu manfaat yang penting kepada setiap kumpulan."],
  ["Sketch the pilot’s activities, resources, income and costs. Identify the assumption most likely to make the idea unworkable.", "Lakarkan aktiviti, sumber, pendapatan dan kos projek rintis. Kenal pasti andaian yang paling boleh menjejaskan pelaksanaan idea jika andaian itu salah."],
  ["Choose a simple measure of benefit, decide how to collect it with consent and set a review point before expanding.", "Pilih satu ukuran manfaat yang mudah dan tentukan cara mengumpul maklumat dengan persetujuan peserta. Tetapkan masa untuk menyemak hasil sebelum memperluas projek."],
  ["A one-page social enterprise canvas for a small pilot.", "Kanvas perusahaan sosial satu halaman bagi projek rintis berskala kecil."],
  ["A pilot budget, one benefit measure and a question to test with a potential customer or partner.", "Belanjawan rintis, satu ukuran manfaat dan satu soalan untuk diuji bersama bakal pelanggan atau rakan kerjasama."],

  // 2027-09-11
  ["Plan a community market stall", "Rancang gerai pasar komuniti"],
  ["Build the practical plan for a first trading day.", "Sediakan rancangan praktikal untuk hari pertama berniaga."],
  ["Prepare for a first trading day by connecting stock, display, prices and customer conversations. Work with a sample market space and a limited budget to practise decisions that must be made before opening and checked at the end of the day.", "Buat persediaan untuk hari pertama berniaga dengan menyelaraskan stok, susun atur gerai, harga dan cara melayan pelanggan. Gunakan contoh tapak pasar dan belanjawan terhad untuk membuat keputusan sebelum gerai dibuka serta menyemaknya pada akhir hari."],
  ["Estimate how many units to bring under two sales scenarios and list the items needed for packing, display and taking orders.", "Anggarkan bilangan unit yang perlu dibawa bagi dua senario jualan. Senaraikan barang yang diperlukan untuk membungkus, mempamerkan produk dan mengambil pesanan."],
  ["Lay out a mock stall with prices and product information visible. Role-play answering a question about an item or an unavailable size.", "Susun gerai contoh supaya harga dan maklumat produk mudah dilihat. Berlatih menjawab soalan pelanggan tentang sesuatu barang atau saiz yang kehabisan stok."],
  ["Record a short set of sample sales and reconcile remaining stock with the opening count. Identify what you would change for a second market.", "Rekodkan beberapa contoh jualan dan semak baki stok dengan membandingkannya dengan jumlah awal. Kenal pasti perkara yang hendak diubah pada hari pasar seterusnya."],
  ["A trading-day checklist, stock list and stall layout.", "Senarai semak hari berniaga, senarai stok dan pelan susun atur gerai."],
  ["A simple sales-and-stock record for reviewing demand after the market.", "Rekod jualan dan stok yang mudah untuk menilai permintaan selepas pasar ditutup."],

  // 2027-09-25
  ["Build a simple sensor", "Bina penderia ringkas"],
  ["Connect a basic classroom sensor and read its output.", "Sambungkan penderia asas di dalam kelas dan baca keluarannya."],
  ["Investigate how a classroom sensor turns a change in its surroundings into a reading. Students work with a facilitator and a low-voltage educational kit, compare repeated measurements and explain what the numbers can and cannot show.", "Siasat cara penderia di dalam kelas menukarkan perubahan persekitaran kepada bacaan. Dengan bimbingan pemudah cara, murid menggunakan kit pendidikan voltan rendah, membandingkan ukuran berulang dan menerangkan apa yang boleh disimpulkan daripada bacaan serta batasnya."],
  ["Identify the sensor, display and power parts on the kit’s guide. Follow the facilitator’s assembly check before taking a first reading.", "Kenal pasti penderia, paparan dan komponen bekalan kuasa dalam panduan kit. Ikuti semakan pemasangan yang dikendalikan oleh pemudah cara sebelum mengambil bacaan pertama."],
  ["Predict what will happen when one classroom condition changes. Record a starting reading and repeat measurements while keeping the other conditions similar.", "Ramalkan apa yang akan berlaku apabila satu keadaan di dalam kelas diubah. Catat bacaan awal dan ulang pengukuran sambil mengekalkan keadaan lain sehampir mungkin dengan asal."],
  ["Compare the readings with another group, describe any variation and suggest a fairer second test.", "Bandingkan bacaan anda dengan bacaan kumpulan lain. Huraikan perbezaan dan cadangkan cara menjadikan ujian kedua lebih adil."],
  ["A labelled kit diagram and a table of repeated readings.", "Rajah kit berlabel dan jadual bacaan yang diambil berulang kali."],
  ["A short explanation connecting the sensor response to the tested change and one limit of the measurement.", "Penerangan ringkas yang mengaitkan tindak balas penderia dengan perubahan yang diuji serta satu batasan pengukuran."],

  // 2027-10-09
  ["Create a skills portfolio", "Bina portfolio kemahiran"],
  ["Show your abilities through a short collection of work samples.", "Tunjukkan kebolehan anda melalui koleksi ringkas contoh hasil kerja."],
  ["Select work samples that demonstrate a skill rather than simply listing it. A school project, practical task or volunteer contribution can become a useful portfolio item when the reader can see the challenge, your contribution and the result.", "Pilih hasil kerja yang membuktikan kemahiran anda. Projek sekolah, tugasan praktikal atau sumbangan sukarela boleh dijadikan bahan portfolio apabila pembaca dapat melihat cabaran yang dihadapi, peranan anda dan hasilnya."],
  ["Choose three examples for a particular role. For each example, name the skill it demonstrates and what evidence a reader can inspect.", "Pilih tiga contoh untuk satu jawatan tertentu. Bagi setiap contoh, nyatakan kemahiran yang ditunjukkan dan bukti yang boleh dilihat oleh pembaca."],
  ["Write brief captions explaining the task, your role and the outcome. Check permission and remove personal or confidential details before sharing.", "Tulis kapsyen ringkas tentang tugas, peranan anda dan hasilnya. Semak kebenaran penggunaan dan buang butiran peribadi atau sulit sebelum berkongsi."],
  ["Arrange the samples in an easy-to-open file or folder, then ask a peer to find evidence for one named skill without guidance.", "Susun bahan dalam fail atau folder yang mudah dibuka. Minta rakan mencari bukti bagi satu kemahiran tertentu tanpa bantuan anda."],
  ["A small portfolio with three captioned work samples.", "Portfolio ringkas yang mengandungi tiga contoh hasil kerja berserta kapsyen."],
  ["A sharing checklist for access permissions, clear file names and tailoring the collection to a role.", "Senarai semak untuk menetapkan kebenaran akses, memilih nama fail yang jelas dan menyesuaikan portfolio dengan jawatan."],

  // 2027-10-16
  ["Community findings forum", "Forum dapatan komuniti"],
  ["Turn local observations into practical recommendations.", "Olah pemerhatian setempat menjadi cadangan yang boleh dilaksanakan."],
  ["Practise presenting community findings in a way that invites disagreement and leads to a concrete decision. Use an example evidence set to distinguish the group’s observations from its interpretation and the action it recommends.", "Berlatih membentangkan dapatan komuniti dengan cara yang mengalu-alukan pandangan berbeza dan membantu kumpulan membuat keputusan. Gunakan contoh himpunan bukti untuk membezakan pemerhatian kumpulan daripada tafsirannya dan tindakan yang dicadangkan."],
  ["Prepare a short account of the question, evidence and limits. Select one example that illustrates the finding without identifying a resident.", "Sediakan penerangan ringkas tentang soalan, bukti dan batasan kajian. Pilih satu contoh yang menggambarkan dapatan tanpa mendedahkan identiti penduduk."],
  ["Present the summary to a small group and invite an alternative interpretation. Note where participants agree and where more information is needed.", "Bentangkan ringkasan kepada kumpulan kecil dan jemput peserta memberikan tafsiran lain. Catat perkara yang dipersetujui dan perkara yang masih memerlukan maklumat."],
  ["Rank possible actions by likely benefit, effort and who can carry them out. Record the reason for the group’s preferred next step.", "Susun cadangan tindakan mengikut jangkaan manfaat, usaha yang diperlukan dan siapa yang boleh melaksanakannya. Catat sebab kumpulan memilih langkah seterusnya."],
  ["A concise findings brief with its evidence and limitations.", "Ringkasan dapatan yang padat berserta bukti dan batasannya."],
  ["A ranked action list and a decision note that retains differing views.", "Senarai tindakan mengikut keutamaan dan catatan keputusan yang turut merakamkan pandangan berbeza."],

  // 2027-10-23
  ["Digital tools for local groups", "Alat digital untuk kumpulan setempat"],
  ["Organise community activities with a simple shared workflow.", "Urus aktiviti komuniti dengan aliran kerja bersama yang mudah."],
  ["Set up a simple digital workflow for a local group planning an activity. Use fictional participants to explore how sign-ups, task assignments and progress updates fit together while keeping contact details visible only to people who need them.", "Bina aliran kerja digital yang mudah untuk kumpulan setempat merancang aktiviti. Gunakan data peserta rekaan untuk melihat kaitan antara pendaftaran, pembahagian tugas dan kemas kini kemajuan. Hadkan paparan maklumat hubungan kepada mereka yang memerlukannya."],
  ["Map the steps from invitation to attendance, then decide which information is necessary at each step.", "Petakan langkah daripada mengundang peserta hingga merekodkan kehadiran. Tentukan maklumat yang diperlukan pada setiap langkah."],
  ["Build a mock sign-up sheet and task board with owners, due dates and status. Use a fictional change to practise keeping the two records consistent.", "Sediakan borang pendaftaran contoh dan papan tugasan yang menyatakan penanggungjawab, tarikh akhir dan status. Gunakan contoh perubahan untuk mengemas kini kedua-dua rekod supaya sepadan."],
  ["Compare what a coordinator, volunteer and participant should see. Test a sample handover and draft a short instruction for the next organiser.", "Bandingkan maklumat yang perlu dilihat oleh penyelaras, sukarelawan dan peserta. Cuba satu serah tugas dan rangka arahan ringkas untuk penganjur seterusnya."],
  ["A sample sign-up sheet and reusable task-board layout.", "Contoh borang pendaftaran dan susun atur papan tugasan yang boleh digunakan semula."],
  ["A role-based access checklist and a handover note for a community activity.", "Senarai semak akses mengikut peranan dan catatan serah tugas bagi aktiviti komuniti."],

  // 2027-11-06
  ["Women in enterprise peer clinic", "Klinik rakan usahawan wanita"],
  ["Improve a small enterprise idea through structured peer feedback.", "Perbaik idea perusahaan kecil melalui maklum balas rakan secara terancang."],
  ["Bring a specific enterprise decision to a peer discussion, such as changing packaging, explaining a service or adjusting an order size. Participants practise asking questions that reveal a buyer’s difficulty and weighing suggestions against their own time and budget.", "Bawa satu keputusan perniagaan untuk dibincangkan bersama rakan, seperti menukar pembungkusan, menerangkan perkhidmatan atau mengubah kuantiti pesanan. Peserta berlatih bertanya untuk memahami kesukaran pembeli dan menilai cadangan berdasarkan masa serta belanjawan masing-masing."],
  ["Present a sketch, price sheet or short service description and ask peers one focused question about it.", "Bentangkan lakaran, senarai harga atau keterangan ringkas perkhidmatan. Ajukan satu soalan khusus kepada rakan tentang bahan tersebut."],
  ["Rotate through customer, presenter and observer roles. Record questions and observations separately from proposed solutions.", "Bergilir sebagai pelanggan, pembentang dan pemerhati. Catat soalan dan pemerhatian secara berasingan daripada cadangan penyelesaian."],
  ["Group the feedback, select three improvements and design one small test that could show whether the most important change helps.", "Kumpulkan maklum balas mengikut tema dan pilih tiga penambahbaikan. Rancang satu ujian kecil untuk menilai sama ada perubahan yang paling penting benar-benar membantu."],
  ["An annotated offer or price sheet with prioritised feedback.", "Tawaran produk atau senarai harga dengan catatan maklum balas mengikut keutamaan."],
  ["A three-change action list and a low-cost test with a review point.", "Senarai tiga perubahan dan satu ujian berkos rendah dengan masa semakan yang ditetapkan."],

  // 2027-11-20
  ["Young creators showcase", "Pameran hasil karya pencipta muda"],
  ["Present a digital story, quiz or original classroom project.", "Bentangkan cerita digital, kuiz atau projek kelas hasil ciptaan sendiri."],
  ["Prepare a short demonstration of an original digital story, quiz or classroom project. Students practise showing how something works, explaining one creative decision and acknowledging help or source material in a supportive, supervised setting.", "Sediakan demonstrasi ringkas bagi cerita digital, kuiz atau projek kelas yang asli. Dalam suasana yang menyokong dan dengan bimbingan, murid berlatih menunjukkan cara karya mereka berfungsi, menerangkan satu pilihan kreatif serta memberikan penghargaan kepada pihak yang membantu atau sumber bahan."],
  ["Choose a feature to demonstrate and write a short opening explaining who the project is for and what it does.", "Pilih satu ciri untuk ditunjukkan dan sediakan pembukaan ringkas yang menerangkan sasaran pengguna dan fungsi projek."],
  ["Rehearse the demonstration with a partner and prepare a drawing or screenshot in case the live demonstration is unavailable.", "Berlatih membuat demonstrasi bersama rakan. Sediakan lukisan atau tangkapan skrin sebagai pilihan sekiranya demonstrasi langsung tidak dapat dilakukan."],
  ["Show the work, answer one audience question and give another creator feedback about a specific feature and a possible next experiment.", "Tunjukkan hasil kerja dan jawab satu soalan daripada penonton. Beri pencipta lain maklum balas tentang satu ciri tertentu dan cadangkan percubaan yang boleh dibuat seterusnya."],
  ["A demonstration outline and a backup visual for the project.", "Rangka demonstrasi dan bahan visual sandaran untuk projek."],
  ["A creator reflection naming a design choice, useful feedback and one idea for the next version.", "Catatan refleksi pencipta tentang satu pilihan reka bentuk, maklum balas yang berguna dan satu idea untuk versi seterusnya."],

  // 2027-12-04
  ["Your next 90 days", "Rancang 90 hari anda yang seterusnya"],
  ["Build a realistic plan for training, job search or a first role.", "Bina rancangan yang realistik untuk mengikuti latihan, mencari kerja atau memulakan pekerjaan pertama."],
  ["Turn a broad aim such as finding training or applying for work into actions you can take over the next 90 days. Build a plan around your available hours, travel and support, with room to change direction when an opportunity closes or new information appears.", "Ubah matlamat umum seperti mencari latihan atau memohon kerja kepada tindakan yang boleh diambil sepanjang 90 hari akan datang. Bina rancangan berdasarkan masa, perjalanan dan sokongan yang ada. Sediakan ruang untuk mengubah haluan apabila peluang ditutup atau maklumat baharu diperoleh."],
  ["Choose one target and identify the evidence, documents or information needed for the first step.", "Pilih satu sasaran. Kenal pasti bukti, dokumen atau maklumat yang diperlukan untuk mengambil langkah pertama."],
  ["Work backwards from the target into three monthly milestones, then schedule a realistic first week with a specific action and completion check.", "Bermula dengan sasaran akhir, tentukan tiga pencapaian bulanan. Kemudian susun jadual minggu pertama yang realistik dengan tindakan khusus dan cara menyemak sama ada tindakan itu sudah selesai."],
  ["Review the plan with a peer, mark one likely obstacle and write a fallback action. Draft the first enquiry or application task before finishing.", "Semak rancangan bersama rakan. Kenal pasti satu halangan yang mungkin timbul dan tulis tindakan alternatif. Sebelum tamat, sediakan draf pertanyaan atau tugasan pertama bagi permohonan anda."],
  ["A 90-day plan with weekly actions, milestones and review dates.", "Pelan 90 hari dengan tindakan mingguan, sasaran kemajuan dan tarikh semakan."],
  ["A prepared first step and a recovery option for a missed or delayed opportunity.", "Langkah pertama yang telah disediakan serta pilihan susulan jika peluang terlepas atau tertangguh."],

  // 2027-12-11
  ["Review the community action plan", "Semak pelan tindakan komuniti"],
  ["Review the year’s priorities and choose a manageable next step.", "Semak keutamaan sepanjang tahun dan pilih langkah seterusnya yang mampu dilaksanakan."],
  ["Review a community action plan against the priority it was meant to address. Use example records to assess progress, identify what changed for residents and decide which work to continue, revise or pause.", "Semak pelan tindakan komuniti berdasarkan keutamaan yang hendak ditanganinya. Gunakan contoh rekod untuk menilai kemajuan, mengenal pasti perubahan yang dialami penduduk dan memilih kerja yang wajar diteruskan, disemak atau ditangguhkan."],
  ["Match each action to the original needs map and look for evidence of progress, including perspectives missing from the record.", "Padankan setiap tindakan dengan peta keperluan asal dan cari bukti kemajuan. Perhatikan juga pandangan yang belum direkodkan."],
  ["Compare planned responsibilities and dates with what happened. Discuss whether a delay came from timing, resources or an assumption that needs revisiting.", "Bandingkan tanggungjawab dan tarikh yang dirancang dengan apa yang berlaku. Bincangkan sama ada kelewatan berpunca daripada penjadualan, sumber atau andaian yang perlu dikaji semula."],
  ["Choose one manageable next action, identify who should be consulted and assign an owner, review date and sign of progress.", "Pilih satu tindakan seterusnya yang mampu diurus. Kenal pasti pihak yang perlu dirujuk, tetapkan penanggungjawab dan tarikh semakan, serta nyatakan tanda kemajuan."],
  ["A review sheet linking actions to community priorities and evidence.", "Helaian semakan yang mengaitkan tindakan dengan keutamaan komuniti dan bukti."],
  ["An updated action plan with a named responsibility, consultation step and review date.", "Pelan tindakan yang dikemas kini dengan penanggungjawab, langkah rundingan dan tarikh semakan."],

  // 2027-12-18
  ["Community solutions exchange", "Perkongsian penyelesaian komuniti"],
  ["Share what worked in a local prototype and what to change next.", "Kongsi perkara yang berkesan dalam prototaip setempat dan perubahan yang boleh dicuba seterusnya."],
  ["Help another community understand what it would take to adapt a local prototype. Share the conditions that made an idea useful, the parts that failed and the resources a new group would need before trying its own small version.", "Bantu komuniti lain memahami keperluan untuk menyesuaikan prototaip setempat. Kongsi keadaan yang menjadikan idea itu berguna, bahagian yang tidak berjaya dan sumber yang diperlukan oleh kumpulan baharu sebelum mencuba versi kecil mereka sendiri."],
  ["Prepare a short case example covering the original problem, the prototype, the test and the evidence for what changed.", "Sediakan contoh kes ringkas yang merangkumi masalah asal, prototaip, ujian dan bukti tentang perubahan yang berlaku."],
  ["Exchange examples with another group. Ask what would differ in its setting, including available people, materials, time and access.", "Bertukar contoh dengan kumpulan lain. Tanya perkara yang mungkin berbeza di tempat mereka, termasuk tenaga kerja, bahan, masa dan kemudahan akses."],
  ["Write a handover note separating essential steps from adaptable ones. Agree on the first test and the information the receiving group could report back.", "Tulis catatan serah tugas yang membezakan langkah penting daripada langkah yang boleh disesuaikan. Persetujui ujian pertama dan maklumat yang boleh dilaporkan semula oleh kumpulan penerima."],
  ["A one-page prototype case note with evidence, costs and limitations.", "Catatan kes prototaip satu halaman yang merangkumi bukti, kos dan batasan."],
  ["An adaptation checklist and a first-test plan for another community.", "Senarai semak penyesuaian dan rancangan ujian pertama untuk komuniti lain."],
]);

const shortPillars = {
  "women-empowerment": ["Women", "Wanita"],
  "children-technology": ["Children & tech", "Kanak-kanak dan teknologi"],
  "youth-career-development": ["Youth & careers", "Belia dan kerjaya"],
  "community-research-solutions": ["Community research", "Penyelidikan komuniti"],
  "community-innovation-development": ["Social innovation", "Inovasi sosial"],
};

const detailLabels = [
  ["What You’ll Practise", "Apa yang akan anda praktikkan"],
  ["What You’ll Take Away", "Apa yang akan anda peroleh"],
  ["Programme outcomes", "Hasil program"],
  ["Register", "Daftar"],
];
for (const [source, translation] of detailLabels) programmeMs.set(source, translation);

const fullDate = (locale) => new Intl.DateTimeFormat(locale, {dateStyle: "long", timeZone: "UTC"});
const dateEn = fullDate("en-GB");
const dateMs = fullDate("ms-MY");
const dayMonth = (locale) => new Intl.DateTimeFormat(locale, {day: "numeric", month: "long", timeZone: "UTC"});
const dayMonthEn = dayMonth("en-GB");
const dayMonthMs = dayMonth("ms-MY");

// The directory, agenda and calendar day labels also render combined text nodes.
for (const p of plan2027) {
  const date = new Date(p.calendarDate);
  const englishDate = dateEn.format(date);
  const malayDate = dateMs.format(date);
  const status = programmeMs.get(p.status);
  programmeMs.set(englishDate, malayDate);
  programmeMs.set(englishDate + " · " + p.status, malayDate + " · " + status);

  const [shortEn, shortMs] = shortPillars[p.pillar];
  programmeMs.set(shortEn, shortMs);
  programmeMs.set(shortEn + " · " + p.status, shortMs + " · " + status);
  const facts = [pillars[p.pillar], p.audience, p.location];
  programmeMs.set(facts.join(" · "), facts.map((fact) => programmeMs.get(fact)).join(" · "));

  const title = programmeMs.get(p.title);
  if (title) {
    programmeMs.set(dayMonthEn.format(date) + ", " + p.title, dayMonthMs.format(date) + ", " + title);
  }
  for (const text of [p.activities, p.takeaways]) {
    const lines = text.split("\n");
    if (lines.every((line) => programmeMs.has(line))) {
      programmeMs.set(text, lines.map((line) => programmeMs.get(line)).join("\n"));
    }
  }
}
