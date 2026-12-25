import type { SeedCategory, SeedProduct } from '../../types/index'

/**
 * Elle hazırlanmış örnek katalog: 17 kategori × 6 ürün = 102 ürün.
 * Renk yazımı: "siyah" → kendi çizimimiz kullanılır, "siyah=erkek-tisort/siyah" → images/urunler altındaki fotoğraf.
 */
const adult = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const kid = ['5-6 Yaş', '7-8 Yaş', '9-10 Yaş', '11-12 Yaş', '13-14 Yaş']
const baby = ['0-3 Ay', '3-6 Ay', '6-9 Ay', '9-12 Ay', '12-18 Ay']

function p(name: string, material: string, colors: string, fit?: string): SeedProduct {
  return { name, material, colors: colors.split(' '), fit }
}

export const leaves: SeedCategory[] = [
  {
    parent: 'kadin', slug: 'kadin-elbise', name: 'Elbise', gender: 'kadin', collection: 'meltem', drawing: 'elbise', sizes: adult, priceRange: [549, 1399],
    products: [
      p('Denim Midi Elbise', '%100 Pamuk Denim', 'lacivert=kadin-elbise/denim', 'Bol Kesim'),
      p('Desen Bloklu Maxi Elbise', '%100 Viskon', 'kahverengi=kadin-elbise/desenli', 'Bol Kesim'),
      p('Kare Yaka Mini Elbise', '%95 Pamuk %5 Elastan', 'turkuaz=kadin-elbise/turkuaz siyah', 'Dar Kesim'),
      p('Puantiyeli Askılı Elbise', '%100 Viskon', 'lacivert=kadin-elbise/puantiye', 'Dar Kesim'),
      p('Balon Kollu Keten Elbise', '%100 Keten', 'bej=kadin-elbise/keten', 'Bol Kesim'),
      p('Kuşaklı Gömlek Elbise', '%100 Pamuk', 'haki bordo ekru', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'kadin', slug: 'kadin-tisort', name: 'Tişört', gender: 'kadin', collection: 'samyeli', drawing: 'tisort', sizes: adult, priceRange: [179, 429],
    products: [
      p('Fitilli Crop Tişört', '%95 Pamuk %5 Elastan', 'beyaz=kadin-tisort/crop-beyaz', 'Dar Kesim'),
      p('Straplez Crop Üst', '%95 Pamuk %5 Elastan', 'gri=kadin-tisort/crop-gri', 'Dar Kesim'),
      p('Bisiklet Yaka Tişört', '%100 Pamuk', 'mercan lacivert beyaz', 'Rahat Kesim'),
      p('V Yaka Tişört', '%100 Pamuk', 'bordo siyah', 'Rahat Kesim'),
      p('Bol Kesim Tişört', '%100 Pamuk', 'turkuaz ekru gri', 'Bol Kesim'),
      p('Kısa Kollu Basic Tişört', '%100 Pamuk', 'pembe mavi', 'Dar Kesim'),
    ],
  },
  {
    parent: 'kadin', slug: 'kadin-jean', name: 'Jean', gender: 'kadin', collection: 'karayel', drawing: 'jean', sizes: adult, priceRange: [599, 1099],
    products: [
      p('Yüksek Bel Mom Jean', '%99 Pamuk %1 Elastan', 'mavi=kadin-jean/mavi siyah', 'Rahat Kesim'),
      p('Yırtık Detaylı Jogger Jean', '%100 Pamuk Denim', 'mavi=kadin-jean/yirtik', 'Rahat Kesim'),
      p('Açık Yıkama Düz Paça Jean', '%100 Pamuk Denim', 'mavi=kadin-jean/acik', 'Düz Kesim'),
      p('Geniş Paça Jean', '%100 Pamuk Denim', 'lacivert gri', 'Bol Kesim'),
      p('Bilek Boy Jean', '%99 Pamuk %1 Elastan', 'siyah ekru', 'Dar Kesim'),
      p('İspanyol Paça Jean', '%98 Pamuk %2 Elastan', 'lacivert', 'Dar Kesim'),
    ],
  },
  {
    parent: 'kadin', slug: 'kadin-dis-giyim', name: 'Dış Giyim', gender: 'kadin', collection: 'poyraz', drawing: 'mont', sizes: adult, priceRange: [1299, 2999],
    products: [
      p('Kemerli Kruvaze Kaban', '%60 Yün %40 Polyester', 'yesil=kadin-dis-giyim/kemerli', 'Dar Kesim'),
      p('Ekose Tüvit Ceket', '%70 Pamuk %30 Akrilik', 'mor=kadin-dis-giyim/ekose', 'Uzun Kesim'),
      p('Tüvit Blazer Ceket', '%70 Pamuk %30 Akrilik', 'bej=kadin-dis-giyim/blazer', 'Dar Kesim'),
      p('Uzun Trençkot', '%65 Polyester %35 Pamuk', 'kahverengi=kadin-dis-giyim/trenc', 'Uzun Kesim'),
      p('Kuşaklı Trençkot', '%65 Polyester %35 Pamuk', 'kirmizi=kadin-dis-giyim/kirmizi', 'Dar Kesim'),
      p('Kapüşonlu Şişme Mont', '%100 Polyamid', 'lacivert ekru bordo', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'kadin', slug: 'kadin-sweatshirt', name: 'Sweatshirt', gender: 'kadin', collection: 'yildiz', drawing: 'sweatshirt', sizes: adult, priceRange: [399, 849],
    products: [
      p('Kapüşonlu Sweatshirt', '%80 Pamuk %20 Polyester', 'gri=kadin-sweatshirt/gri mercan', 'Rahat Kesim'),
      p('Kalın Dokulu Kapüşonlu', '%80 Pamuk %20 Polyester', 'siyah=kadin-sweatshirt/siyah', 'Bol Kesim'),
      p('Bisiklet Yaka Sweatshirt', '%100 Pamuk', 'ekru yesil', 'Rahat Kesim'),
      p('Kısa Kesim Sweatshirt', '%100 Pamuk', 'pembe turkuaz', 'Dar Kesim'),
      p('Yarım Fermuarlı Sweatshirt', '%80 Pamuk %20 Polyester', 'lacivert bej', 'Rahat Kesim'),
      p('Şardonlu Sweatshirt', '%80 Pamuk %20 Polyester', 'bordo gri siyah', 'Bol Kesim'),
    ],
  },
  {
    parent: 'kadin', slug: 'kadin-tesettur-giyim', name: 'Tesettür Giyim', gender: 'kadin', collection: 'kesisleme', drawing: 'tunik', sizes: adult, priceRange: [499, 1499],
    products: [
      p('Düğmeli Uzun Tunik', '%100 Viskon', 'lacivert bej', 'Bol Kesim'),
      p('Kuşaklı Ferace', '%100 Polyester', 'siyah bordo', 'Uzun Kesim'),
      p('Pileli Uzun Tunik', '%100 Viskon', 'yesil ekru', 'Bol Kesim'),
      p('Keten Karışımlı Tunik', '%55 Keten %45 Viskon', 'kahverengi mavi', 'Rahat Kesim'),
      p('Cepli Günlük Ferace', '%100 Polyester', 'gri lacivert', 'Uzun Kesim'),
      p('Fırfır Detaylı Tunik', '%100 Pamuk', 'pembe siyah', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'erkek', slug: 'erkek-tisort', name: 'Tişört', gender: 'erkek', collection: 'samyeli', drawing: 'tisort', sizes: adult, priceRange: [199, 449],
    products: [
      p('Kalın Kumaş Bol Tişört', '%100 Pamuk', 'siyah=erkek-tisort/siyah pembe=erkek-tisort/pembe beyaz=erkek-tisort/beyaz', 'Bol Kesim'),
      p('Kırçıllı Basic Tişört', '%60 Pamuk %40 Polyester', 'gri=erkek-tisort/gri', 'Dar Kesim'),
      p('Düşük Omuzlu Tişört', '%100 Pamuk', 'beyaz=erkek-tisort/beyaz lacivert', 'Bol Kesim'),
      p('Polo Yaka Tişört', '%100 Pamuk Pike', 'haki lacivert bordo', 'Rahat Kesim'),
      p('Pastel Renk Tişört', '%100 Pamuk', 'pembe=erkek-tisort/pembe mavi', 'Rahat Kesim'),
      p('Cepli Tişört', '%100 Pamuk', 'kahverengi ekru', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'erkek', slug: 'erkek-gomlek', name: 'Gömlek', gender: 'erkek', collection: 'imbat', drawing: 'gomlek', sizes: adult, priceRange: [449, 899],
    products: [
      p('Ekose Oduncu Gömlek', '%100 Pamuk', 'mavi=erkek-gomlek/ekose', 'Rahat Kesim'),
      p('Uzun Kollu Slim Gömlek', '%97 Pamuk %3 Elastan', 'yesil=erkek-gomlek/yesil beyaz', 'Dar Kesim'),
      p('Dik Duruşlu Gömlek', '%100 Pamuk', 'siyah=erkek-gomlek/siyah', 'Dar Kesim'),
      p('Keten Gömlek', '%100 Keten', 'bej beyaz', 'Rahat Kesim'),
      p('Oxford Gömlek', '%100 Pamuk', 'mavi pembe', 'Dar Kesim'),
      p('Kadife Gömlek', '%100 Pamuk Kadife', 'kahverengi haki', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'erkek', slug: 'erkek-jean', name: 'Jean', gender: 'erkek', collection: 'karayel', drawing: 'jean', sizes: adult, priceRange: [599, 1099],
    products: [
      p('Diz Yırtıklı Siyah Jean', '%98 Pamuk %2 Elastan', 'siyah=erkek-jean/siyah', 'Dar Kesim'),
      p('Açık Mavi Kıvrık Paça Jean', '%100 Pamuk Denim', 'mavi=erkek-jean/acik', 'Düz Kesim'),
      p('Düz Paça Jean', '%100 Pamuk Denim', 'lacivert mavi', 'Düz Kesim'),
      p('Bol Kesim Jean', '%100 Pamuk Denim', 'gri siyah', 'Bol Kesim'),
      p('Daralan Paça Jean', '%98 Pamuk %2 Elastan', 'lacivert', 'Dar Kesim'),
      p('Beş Cep Renkli Jean', '%98 Pamuk %2 Elastan', 'haki bej', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'erkek', slug: 'erkek-dis-giyim', name: 'Dış Giyim', gender: 'erkek', collection: 'poyraz', drawing: 'mont', sizes: adult, priceRange: [1199, 3299],
    products: [
      p('Suni Deri Bomber Ceket', '%100 Poliüretan', 'siyah=erkek-dis-giyim/deri', 'Rahat Kesim'),
      p('Fermuarlı Bomber Ceket', '%100 Polyester', 'siyah=erkek-dis-giyim/siyah lacivert', 'Dar Kesim'),
      p('Baskılı Saha Ceketi', '%100 Pamuk', 'haki=erkek-dis-giyim/haki', 'Rahat Kesim'),
      p('Şişme Mont', '%100 Polyamid', 'mercan lacivert siyah', 'Rahat Kesim'),
      p('Yün Karışımlı Kaban', '%60 Yün %40 Polyester', 'gri kahverengi', 'Dar Kesim'),
      p('Rüzgârlık', '%100 Polyamid', 'turkuaz haki', 'Rahat Kesim'),
    ],
  },
  {
    parent: 'erkek', slug: 'erkek-esofman', name: 'Eşofman ve Sweatshirt', gender: 'erkek', collection: 'yildiz', drawing: 'esofman', sizes: adult, priceRange: [399, 949],
    products: [
      p('Kapüşonlu Kalın Sweatshirt', '%80 Pamuk %20 Polyester', 'beyaz=erkek-esofman/beyaz', 'Bol Kesim'),
      p('Jogger Eşofman Altı', '%80 Pamuk %20 Polyester', 'gri siyah', 'Rahat Kesim'),
      p('Düz Paça Eşofman Altı', '%100 Pamuk', 'lacivert haki', 'Düz Kesim'),
      p('Fermuarlı Cepli Eşofman Altı', '%100 Polyester', 'siyah', 'Dar Kesim'),
      p('Şardonlu Eşofman Altı', '%80 Pamuk %20 Polyester', 'kahverengi bej', 'Rahat Kesim'),
      p('Şeritli Eşofman Altı', '%100 Polyester', 'yesil lacivert', 'Dar Kesim'),
    ],
  },
  {
    parent: 'kiz-cocuk', slug: 'kiz-cocuk-elbise', name: 'Elbise', gender: 'kiz-cocuk', collection: 'esinti', drawing: 'elbise', sizes: kid, priceRange: [249, 599],
    products: [
      p('Kolsuz Pamuklu Elbise', '%100 Pamuk', 'mercan turkuaz'),
      p('Uzun Kollu Kadife Elbise', '%95 Pamuk %5 Elastan', 'bordo lacivert'),
      p('Fırfırlı Yazlık Elbise', '%100 Pamuk', 'pembe ekru'),
      p('Salopet Elbise', '%100 Pamuk Denim', 'mavi'),
      p('Kloş Kesim Elbise', '%100 Viskon', 'mor pembe'),
      p('Örme Kışlık Elbise', '%60 Pamuk %40 Akrilik', 'yesil gri'),
    ],
  },
  {
    parent: 'kiz-cocuk', slug: 'kiz-cocuk-tisort', name: 'Tişört', gender: 'kiz-cocuk', collection: 'esinti', drawing: 'tisort', sizes: kid, priceRange: [129, 259],
    products: [
      p('Kısa Kollu Basic Tişört', '%100 Pamuk', 'pembe beyaz mor'),
      p('Büzgü Kollu Tişört', '%100 Pamuk', 'mercan ekru'),
      p('Rahat Kesim Tişört', '%100 Pamuk', 'turkuaz gri'),
      p('Uzun Boy Tişört', '%100 Pamuk', 'lacivert pembe'),
      p('Yumuşak Dokulu Tişört', '%95 Pamuk %5 Elastan', 'yesil beyaz'),
      p('Spor Tişört', '%100 Polyester', 'mor siyah'),
    ],
  },
  {
    parent: 'erkek-cocuk', slug: 'erkek-cocuk-tisort', name: 'Tişört', gender: 'erkek-cocuk', collection: 'esinti', drawing: 'tisort', sizes: kid, priceRange: [129, 259],
    products: [
      p('Bisiklet Yaka Çocuk Tişörtü', '%100 Pamuk', 'mavi beyaz lacivert'),
      p('Polo Yaka Çocuk Tişörtü', '%100 Pamuk Pike', 'yesil mercan'),
      p('Nefes Alan Spor Tişört', '%100 Polyester', 'siyah turkuaz'),
      p('Cepli Çocuk Tişörtü', '%100 Pamuk', 'haki ekru'),
      p('Kalın Dikişli Tişört', '%100 Pamuk', 'bordo gri'),
      p('Oyun Tişörtü', '%100 Pamuk', 'kirmizi lacivert'),
    ],
  },
  {
    parent: 'erkek-cocuk', slug: 'erkek-cocuk-pantolon', name: 'Pantolon', gender: 'erkek-cocuk', collection: 'esinti', drawing: 'jean', sizes: kid, priceRange: [229, 499],
    products: [
      p('Beli Lastikli Jean', '%99 Pamuk %1 Elastan', 'mavi lacivert'),
      p('Kargo Pantolon', '%100 Pamuk', 'haki siyah'),
      p('Gabardin Pantolon', '%98 Pamuk %2 Elastan', 'bej lacivert'),
      p('Okul Pantolonu', '%65 Polyester %35 Viskon', 'gri siyah'),
      p('Kadife Pantolon', '%100 Pamuk Kadife', 'kahverengi yesil'),
      p('Diz Takviyeli Jean', '%99 Pamuk %1 Elastan', 'lacivert'),
    ],
  },
  {
    parent: 'bebek', slug: 'kiz-bebek', name: 'Kız Bebek', gender: 'kiz-bebek', collection: 'esinti', drawing: 'tulum', sizes: baby, priceRange: [149, 389],
    products: [
      p('El Örgüsü Görünümlü Hırka', '%100 Pamuk', 'pembe=kiz-bebek/orgu'),
      p('Çıtçıtlı Uzun Kollu Body', '%100 Organik Pamuk', 'ekru=kiz-bebek/body'),
      p('Patikli Tulum', '%100 Pamuk', 'pembe mor'),
      p('Fermuarlı Uyku Tulumu', '%100 Pamuk', 'mercan ekru'),
      p('Kadife Tulum', '%80 Pamuk %20 Polyester', 'bordo gri'),
      p('Çizgisiz Basic Tulum', '%100 Organik Pamuk', 'beyaz turkuaz'),
    ],
  },
  {
    parent: 'bebek', slug: 'erkek-bebek', name: 'Erkek Bebek', gender: 'erkek-bebek', collection: 'esinti', drawing: 'tulum', sizes: baby, priceRange: [149, 389],
    products: [
      p('Çizgili Şortlu Takım', '%100 Pamuk', 'siyah=erkek-bebek/cizgili'),
      p('Desenli Uzun Kollu Body', '%100 Organik Pamuk', 'bej=kiz-bebek/body'),
      p('Patikli Kışlık Tulum', '%80 Pamuk %20 Polyester', 'lacivert gri'),
      p('Fermuarlı Tulum', '%100 Pamuk', 'mavi yesil'),
      p('Kapüşonlu Tulum', '%100 Pamuk', 'haki kahverengi'),
      p('Hafif Yazlık Tulum', '%100 Organik Pamuk', 'beyaz mavi'),
    ],
  },
]
