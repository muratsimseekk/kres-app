import { PrismaClient, VeliRol } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // 1. Sınıflar oluştur
  console.log("\n📚 Sınıflar oluşturuluyor...");
  const sinif1 = await prisma.sinif.upsert({
    where: { id: "sinif-1" },
    update: {},
    create: {
      id: "sinif-1",
      ad: "Papatya",
      sube: "A",
      donem: "2024-2025",
      seviye: "Anaokulu",
      kapasite: 20,
      oda: "101",
    },
  });

  const sinif2 = await prisma.sinif.upsert({
    where: { id: "sinif-2" },
    update: {},
    create: {
      id: "sinif-2",
      ad: "Lale",
      sube: "B",
      donem: "2024-2025",
      seviye: "Anaokulu",
      kapasite: 20,
      oda: "102",
    },
  });
  console.log("✅ 2 sınıf oluşturuldu: Papatya-A, Lale-B");

  // 2. Eğitimciler oluştur (6 tane, farklı branşlar)
  console.log("\n👨‍🏫 Eğitimciler oluşturuluyor...");
  const branslar = [
    {
      tc: "10000000001",
      ad: "Ayşe",
      soyad: "Yılmaz",
      brans: "Sınıf Öğretmeni",
      email: "ayse.yilmaz@kres.com",
    },
    {
      tc: "10000000002",
      ad: "Mehmet",
      soyad: "Demir",
      brans: "Müzik",
      email: "mehmet.demir@kres.com",
    },
    {
      tc: "10000000003",
      ad: "Zeynep",
      soyad: "Kaya",
      brans: "Beden Eğitimi",
      email: "zeynep.kaya@kres.com",
    },
    {
      tc: "10000000004",
      ad: "Ali",
      soyad: "Öztürk",
      brans: "İngilizce",
      email: "ali.ozturk@kres.com",
    },
    {
      tc: "10000000005",
      ad: "Fatma",
      soyad: "Şahin",
      brans: "Resim",
      email: "fatma.sahin@kres.com",
    },
    {
      tc: "10000000006",
      ad: "Ahmet",
      soyad: "Aydın",
      brans: "Drama",
      email: "ahmet.aydin@kres.com",
    },
  ];

  const egitimciler = [];
  for (const egitimci of branslar) {
    const created = await prisma.egitimci.upsert({
      where: { tcNo: egitimci.tc },
      update: {},
      create: {
        tcNo: egitimci.tc,
        ad: egitimci.ad,
        soyad: egitimci.soyad,
        brans: egitimci.brans,
        email: egitimci.email,
        phone: `555${egitimci.tc.slice(-7)}`,
      },
    });
    egitimciler.push(created);
    console.log(`  ✓ ${egitimci.ad} ${egitimci.soyad} - ${egitimci.brans}`);
  }

  // 3. Sınıf-Eğitimci atamaları (her sınıfa 3 branş)
  console.log("\n🔗 Sınıf-Eğitimci atamaları yapılıyor...");
  // Papatya-A: Sınıf Öğretmeni, Müzik, Beden Eğitimi
  for (let i = 0; i < 3; i++) {
    await prisma.sinifEgitmen.upsert({
      where: {
        sinifId_egitimciId: {
          sinifId: sinif1.id,
          egitimciId: egitimciler[i].id,
        },
      },
      update: {},
      create: {
        sinifId: sinif1.id,
        egitimciId: egitimciler[i].id,
      },
    });
  }
  console.log(
    `  ✓ Papatya-A: ${branslar[0].brans}, ${branslar[1].brans}, ${branslar[2].brans}`
  );

  // Lale-B: İngilizce, Resim, Drama
  for (let i = 3; i < 6; i++) {
    await prisma.sinifEgitmen.upsert({
      where: {
        sinifId_egitimciId: {
          sinifId: sinif2.id,
          egitimciId: egitimciler[i].id,
        },
      },
      update: {},
      create: {
        sinifId: sinif2.id,
        egitimciId: egitimciler[i].id,
      },
    });
  }
  console.log(
    `  ✓ Lale-B: ${branslar[3].brans}, ${branslar[4].brans}, ${branslar[5].brans}`
  );

  // 4. Öğrenciler oluştur (40 tane - her sınıfa 20'şer)
  console.log("\n👶 Öğrenciler oluşturuluyor...");

  const isimler = [
    "Ali",
    "Ayşe",
    "Mehmet",
    "Zeynep",
    "Ahmet",
    "Fatma",
    "Mustafa",
    "Emine",
    "Yusuf",
    "Hatice",
    "Hasan",
    "Merve",
    "Hüseyin",
    "Elif",
    "Ömer",
    "Seda",
    "İbrahim",
    "Büşra",
    "Murat",
    "Esra",
    "Can",
    "Deniz",
    "Efe",
    "Su",
    "Arda",
    "Defne",
    "Berat",
    "Duru",
    "Kaan",
    "Ela",
    "Cem",
    "Ada",
    "Emir",
    "Nehir",
    "Eren",
    "Lara",
    "Burak",
    "Naz",
    "Kerem",
    "Selin",
  ];

  const soyisimler = [
    "Yılmaz",
    "Kaya",
    "Demir",
    "Çelik",
    "Öz",
    "Aydın",
    "Özkan",
    "Yıldız",
    "Arslan",
    "Koç",
    "Şahin",
    "Özdemir",
    "Çetin",
    "Kara",
    "Aksoy",
    "Öztürk",
    "Şen",
    "Güler",
    "Başar",
    "Erdem",
  ];

  const ogrenciler = [];
  let ogrenciIndex = 0;

  // Her sınıfa 20'şer öğrenci
  for (const sinif of [sinif1, sinif2]) {
    console.log(`\n  ${sinif.ad}-${sinif.sube} sınıfı için öğrenciler:`);
    for (let i = 0; i < 20; i++) {
      const tcNo = `20000${ogrenciIndex.toString().padStart(6, "0")}`;
      const dogumYili = 2019 + Math.floor(Math.random() * 3); // 2019-2021
      const dogumAy = Math.floor(Math.random() * 12) + 1;
      const dogumGun = Math.floor(Math.random() * 28) + 1;

      const ogrenci = await prisma.ogrenci.upsert({
        where: { tcNo: tcNo },
        update: {},
        create: {
          tcNo: tcNo,
          ad: isimler[ogrenciIndex % isimler.length],
          soyad: soyisimler[Math.floor(ogrenciIndex / 2) % soyisimler.length],
          dogumTarihi: new Date(
            `${dogumYili}-${dogumAy.toString().padStart(2, "0")}-${dogumGun.toString().padStart(2, "0")}`
          ),
          sinifId: sinif.id,
        },
      });
      ogrenciler.push(ogrenci);
      console.log(
        `    ${ogrenciIndex + 1}. ${ogrenci.ad} ${ogrenci.soyad} (${tcNo})`
      );
      ogrenciIndex++;
    }
  }
  console.log(`\n✅ ${ogrenciler.length} öğrenci oluşturuldu`);

  // 5. Her öğrenci için veliler oluştur (Anne ve Baba)
  console.log("\n👨‍👩‍👧‍👦 Veliler oluşturuluyor...");
  let veliCount = 0;

  for (let i = 0; i < ogrenciler.length; i++) {
    const ogrenci = ogrenciler[i];

    // Anne oluştur
    const anneTc = `30000${(i * 2).toString().padStart(6, "0")}`;
    const anne = await prisma.veli.upsert({
      where: { tcNo: anneTc },
      update: {},
      create: {
        tcNo: anneTc,
        ad: i % 2 === 0 ? "Ayşe" : "Fatma",
        soyad: ogrenci.soyad,
        email: `anne${i + 1}@email.com`,
        phone: `555${(3000000 + i).toString()}`,
      },
    });

    // Anne-Öğrenci bağlantısı
    await prisma.veliOgrenci.upsert({
      where: {
        veliId_ogrenciId: {
          veliId: anne.id,
          ogrenciId: ogrenci.id,
        },
      },
      update: {},
      create: {
        veliId: anne.id,
        ogrenciId: ogrenci.id,
        rol: VeliRol.MOTHER,
      },
    });
    veliCount++;

    // Baba oluştur
    const babaTc = `30000${(i * 2 + 1).toString().padStart(6, "0")}`;
    const baba = await prisma.veli.upsert({
      where: { tcNo: babaTc },
      update: {},
      create: {
        tcNo: babaTc,
        ad: i % 2 === 0 ? "Mehmet" : "Ahmet",
        soyad: ogrenci.soyad,
        email: `baba${i + 1}@email.com`,
        phone: `555${(4000000 + i).toString()}`,
      },
    });

    // Baba-Öğrenci bağlantısı
    await prisma.veliOgrenci.upsert({
      where: {
        veliId_ogrenciId: {
          veliId: baba.id,
          ogrenciId: ogrenci.id,
        },
      },
      update: {},
      create: {
        veliId: baba.id,
        ogrenciId: ogrenci.id,
        rol: VeliRol.FATHER,
      },
    });
    veliCount++;

    if ((i + 1) % 10 === 0) {
      console.log(
        `  ✓ ${i + 1} öğrenci için veliler oluşturuldu (${veliCount} veli)`
      );
    }
  }
  console.log(
    `✅ Toplam ${veliCount} veli oluşturuldu (${ogrenciler.length} öğrenci için)`
  );

  // 6. Her sınıfın eğitimcilerini o sınıfın öğrencilerine ata
  console.log("\n🎓 Öğrenci-Eğitimci atamaları yapılıyor...");

  // Papatya-A sınıfının öğrencileri için (ilk 20 öğrenci)
  for (let i = 0; i < 20; i++) {
    for (let j = 0; j < 3; j++) {
      // İlk 3 eğitimci
      await prisma.ogrenciEgitmen.upsert({
        where: {
          ogrenciId_egitimciId: {
            ogrenciId: ogrenciler[i].id,
            egitimciId: egitimciler[j].id,
          },
        },
        update: {},
        create: {
          ogrenciId: ogrenciler[i].id,
          egitimciId: egitimciler[j].id,
        },
      });
    }
  }
  console.log(`  ✓ Papatya-A: 20 öğrenci × 3 eğitimci = 60 atama`);

  // Lale-B sınıfının öğrencileri için (son 20 öğrenci)
  for (let i = 20; i < 40; i++) {
    for (let j = 3; j < 6; j++) {
      // Son 3 eğitimci
      await prisma.ogrenciEgitmen.upsert({
        where: {
          ogrenciId_egitimciId: {
            ogrenciId: ogrenciler[i].id,
            egitimciId: egitimciler[j].id,
          },
        },
        update: {},
        create: {
          ogrenciId: ogrenciler[i].id,
          egitimciId: egitimciler[j].id,
        },
      });
    }
  }
  console.log(`  ✓ Lale-B: 20 öğrenci × 3 eğitimci = 60 atama`);
  console.log(`✅ Toplam 120 öğrenci-eğitimci ataması yapıldı`);

  // 7. Örnek raporlar oluştur
  console.log("\n📝 Örnek raporlar oluşturuluyor...");
  const raporSayisi = 10;
  for (let i = 0; i < raporSayisi; i++) {
    const randomOgrenci =
      ogrenciler[Math.floor(Math.random() * ogrenciler.length)];
    const randomEgitimci = egitimciler[Math.floor(Math.random() * 6)];

    await prisma.rapor.create({
      data: {
        ogrenciId: randomOgrenci.id,
        egitimciId: randomEgitimci.id,
        baslik: `${randomOgrenci.ad} - Haftalık Gelişim Raporu ${i + 1}`,
        icerik: `${randomOgrenci.ad} bu hafta derslerimizde çok başarılı bir performans gösterdi. Sosyal aktivitelere aktif katılım sağladı.`,
      },
    });
  }
  console.log(`✅ ${raporSayisi} örnek rapor oluşturuldu`);

  console.log("\n🎉 Seeding tamamlandı!");
  console.log("\n📊 Özet:");
  console.log("  • 2 Sınıf (Papatya-A, Lale-B)");
  console.log(
    "  • 6 Eğitimci (Sınıf Öğretmeni, Müzik, Beden Eğitimi, İngilizce, Resim, Drama)"
  );
  console.log("  • 40 Öğrenci (her sınıfa 20'şer)");
  console.log("  • 80 Veli (her öğrenci için anne ve baba)");
  console.log("  • 120 Öğrenci-Eğitimci ataması");
  console.log("  • 10 Örnek rapor");
}

main()
  .catch((e) => {
    console.error("❌ Seeding hatası:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
