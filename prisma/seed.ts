import bcrypt from 'bcryptjs';
import { PrismaClient } from './generated/client';
import { PrismaPg } from '@prisma/adapter-pg';
import ProvincesData from '../mock/ProvincesData.json';
import CitiesData from '../mock/CitiesData.json';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const db = new PrismaClient({ adapter });

async function main() {
  // insert users
  const users = [
    {
      email: 'navid.behroozimajd78@gmail.com',
      password: bcrypt.hashSync('R@UbikSC0@', 12),
      mobile: '09397967117',
      role: 'ADMIN' as const,
      isAdmin: true,
    },
    {
      email: 'zhubinzed@gmail.com',
      password: bcrypt.hashSync('Zhubin123!@#', 12),
      mobile: '09053081165',
      role: 'ADMIN' as const,
      isAdmin: true,
    },
    {
      email: 'yasa@dokhtari.com',
      password: bcrypt.hashSync('Yasa123!@#', 12),
      mobile: '09125221891',
      role: 'ADMIN' as const,
      isAdmin: true,
    },
    {
      email: 'mohsen@dokhtari.com',
      password: bcrypt.hashSync('Mohsen123!@#', 12),
      mobile: '09124644834',
      role: 'ADMIN' as const,
      isAdmin: true,
    },
  ];

  for (const user of users) {
    await db.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        password: user.password,
        mobile: user.mobile,
        role: user.role,
        isAdmin: user.isAdmin,
      },
    });
  }
  console.log('✅ users imported');

  // insert cities and provinces data
  for (const province of ProvincesData) {
    await db.province.upsert({
      where: { id: province.id },
      update: {},
      create: {
        id: province.id,
        label: province.label,
        value: province.value,
      },
    });
  }
  console.log('✅ provinces imported. length: ', ProvincesData.length);

  for (const city of CitiesData) {
    await db.city.upsert({
      where: { id: city.id },
      update: {},
      create: {
        id: city.id,
        label: city.label,
        value: city.value,
        province_id: city.province_id,
        province_value: city.province_value,
      },
    });
  }
  console.log('✅ cities imported. length: ', CitiesData.length);

  // insert categories
  const categories = [
    {
      title: 'مراقبت از پوست',
      slug: 'skin-care',
      description: 'محصولات مراقبت از پوست صورت و بدن',
      googleTitle: 'خرید محصولات مراقبت پوست',
      isPublished: true,
    },
    {
      title: 'مراقبت از مو',
      slug: 'hair-care',
      description: 'شامپو، نرم کننده، ماسک و سایر محصولات مراقبت مو',
      googleTitle: 'خرید محصولات مراقبت مو',
      isPublished: true,
    },
    {
      title: 'آرایش صورت',
      slug: 'makeup',
      description: 'کرم پودر، کانسیلر، رژگونه و سایر محصولات آرایشی',
      googleTitle: 'خرید لوازم آرایش صورت',
      isPublished: true,
    },
    {
      title: 'آرایش چشم',
      slug: 'eye-makeup',
      description: 'ریمل، خط چشم، سایه و محصولات آرایش چشم',
      googleTitle: 'خرید لوازم آرایش چشم',
      isPublished: true,
    },
    {
      title: 'آرایش لب',
      slug: 'lip-makeup',
      description: 'رژ لب، تینت لب، لب گلاس و محصولات مراقبت لب',
      googleTitle: 'خرید رژ لب و محصولات آرایش لب',
      isPublished: true,
    },
    {
      title: 'عطر و ادکلن',
      slug: 'perfume',
      description: 'عطر و ادکلن زنانه و مردانه',
      googleTitle: 'خرید عطر و ادکلن اصل',
      isPublished: true,
    },
    {
      title: 'بهداشت شخصی',
      slug: 'personal-care',
      description: 'محصولات بهداشتی و مراقبت شخصی',
      googleTitle: 'خرید محصولات بهداشتی',
      isPublished: true,
    },
  ];

  for (const category of categories) {
    await db.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: {
        title: category.title,
        slug: category.slug,
        description: category.description,
        googleTitle: category.googleTitle,
        isPublished: category.isPublished,
      },
    });
  }
  console.log('✅ categories imported. length: ', categories.length);

  // insert brands
  const brands = [
    {
      title: 'لورآل',
      slug: 'loreal',
      description: 'محصولات برند لورآل پاریس',
      googleTitle: 'محصولات لورآل',
      isPublished: true,
    },
    {
      title: 'گارنیر',
      slug: 'garnier',
      description: 'محصولات برند گارنیر',
      googleTitle: 'محصولات گارنیر',
      isPublished: true,
    },
    {
      title: 'نوت',
      slug: 'note',
      description: 'لوازم آرایشی برند نوت',
      googleTitle: 'محصولات آرایشی نوت',
      isPublished: true,
    },
    {
      title: 'مای',
      slug: 'may',
      description: 'لوازم آرایشی برند مای',
      googleTitle: 'محصولات آرایشی مای',
      isPublished: true,
    },
    {
      title: 'کالیستا',
      slug: 'callista',
      description: 'لوازم آرایشی برند کالیستا',
      googleTitle: 'محصولات کالیستا',
      isPublished: true,
    },
    {
      title: 'بیودرما',
      slug: 'bioderma',
      description: 'محصولات مراقبت پوست بیودرما',
      googleTitle: 'محصولات بیودرما',
      isPublished: true,
    },
    {
      title: 'ویشی',
      slug: 'vichy',
      description: 'محصولات مراقبت پوست ویشی',
      googleTitle: 'محصولات ویشی',
      isPublished: true,
    },
    {
      title: 'نیوا',
      slug: 'nivea',
      description: 'محصولات مراقبتی نیوا',
      googleTitle: 'محصولات نیوا',
      isPublished: true,
    },
  ];

  for (const brand of brands) {
    await db.brand.upsert({
      where: { slug: brand.slug },
      update: {},
      create: {
        title: brand.title,
        slug: brand.slug,
        description: brand.description,
        googleTitle: brand.googleTitle,
        isPublished: brand.isPublished,
      },
    });
  }
  console.log('✅ brands imported. length: ', brands.length);

  // get categories and brands for relation
  const skinCareCategory = await db.category.findUnique({
    where: { slug: 'skin-care' },
  });
  const hairCareCategory = await db.category.findUnique({
    where: { slug: 'hair-care' },
  });
  const makeupCategory = await db.category.findUnique({
    where: { slug: 'makeup' },
  });
  const eyeMakeupCategory = await db.category.findUnique({
    where: { slug: 'eye-makeup' },
  });
  const lipMakeupCategory = await db.category.findUnique({
    where: { slug: 'lip-makeup' },
  });
  const perfumeCategory = await db.category.findUnique({
    where: { slug: 'perfume' },
  });

  const lorealBrand = await db.brand.findUnique({ where: { slug: 'loreal' } });
  const garnierBrand = await db.brand.findUnique({
    where: { slug: 'garnier' },
  });
  const noteBrand = await db.brand.findUnique({ where: { slug: 'note' } });
  const mayBrand = await db.brand.findUnique({ where: { slug: 'may' } });
  const callistaBrand = await db.brand.findUnique({
    where: { slug: 'callista' },
  });
  const biodermaBrand = await db.brand.findUnique({
    where: { slug: 'bioderma' },
  });
  const vichyBrand = await db.brand.findUnique({ where: { slug: 'vichy' } });
  const niveaBrand = await db.brand.findUnique({ where: { slug: 'nivea' } });

  // insert products
  const products = [
    {
      title: 'کرم مرطوب کننده نیوا مدل Soft',
      slug: 'nivea-soft-moisturizing-cream',
      description: 'کرم مرطوب کننده نیوا Soft برای انواع پوست مناسب برای صورت، دست و بدن',
      googleTitle: 'خرید کرم مرطوب کننده نیوا Soft',
      currentPrice: 285000,
      oldPrice: 320000,
      weight: 200,
      length: 80,
      width: 80,
      height: 50,
      isPublished: true,
      isAvailable: true,
      isMostPopular: true,
      isInDiscount: true,
      isDailyOffer: false,
      isFragile: false,
      brandId: niveaBrand?.id,
      categoryId: skinCareCategory?.id,
      aiKeywords: ['کرم', 'مرطوب کننده', 'نیوا', 'آبرسان'],
      gallery: ['/images/products/nivea-soft.jpg'],
      technicalInfo: {
        حجم: '200 میلی‌لیتر',
        'نوع پوست': 'همه انواع پوست',
        'ساخت کشور': 'آلمان',
        'مدت ماندگاری': '12 ماه پس از باز شدن',
      },

      variants: {
        حجم: ['75ml', '200ml', '300ml'],
      },
    },
    {
      title: 'شامپو گارنیر مدل Fructis برای موهای آسیب دیده',
      slug: 'garnier-fructis-shampoo-damaged-hair',
      description: 'شامپو تقویت کننده و ترمیم کننده موهای آسیب دیده گارنیر فروکتیس',
      googleTitle: 'خرید شامپو گارنیر فروکتیس',
      currentPrice: 245000,
      oldPrice: null,
      weight: 400,
      length: 60,
      width: 60,
      height: 200,
      isPublished: true,
      isAvailable: true,
      isMostPopular: false,
      isInDiscount: false,
      isDailyOffer: true,
      isFragile: false,
      brandId: garnierBrand?.id,
      categoryId: hairCareCategory?.id,
      aiKeywords: ['شامپو', 'گارنیر', 'فروکتیس', 'ترمیم مو'],
      gallery: ['/images/products/garnier-fructis.jpg'],
      technicalInfo: {
        حجم: '400 میلی‌لیتر',
        'مناسب برای': 'موهای آسیب دیده و خشک',
        'عصاره فعال': 'سراماید و میوه',
        'ساخت کشور': 'فرانسه',
      },

      variants: {
        حجم: ['200ml', '400ml', '700ml'],
        نوع: ['آسیب دیده', 'خشک', 'چرب', 'معمولی'],
      },
    },
    {
      title: 'کرم پودر نوت مدل Mineral',
      slug: 'note-mineral-powder-foundation',
      description: 'کرم پودر فشرده نوت با پوشش دهی عالی و بافت سبک',
      googleTitle: 'خرید کرم پودر نوت مینرال',
      currentPrice: 520000,
      oldPrice: 580000,
      weight: 50,
      length: 70,
      width: 70,
      height: 20,
      isPublished: true,
      isAvailable: true,
      isMostPopular: false,
      isInDiscount: true,
      isDailyOffer: false,
      isFragile: true,
      brandId: noteBrand?.id,
      categoryId: makeupCategory?.id,
      aiKeywords: ['کرم پودر', 'نوت', 'آرایش', 'فاندیشن'],
      gallery: ['/images/products/note-foundation.jpg'],
      technicalInfo: {
        وزن: '10 گرم',
        'نوع پوست': 'همه انواع پوست',
        پوشش: 'متوسط تا کامل',
        فینیش: 'مات',
      },

      variants: {
        شماره: ['100', '101', '102', '103', '104', '105'],
        رنگ: ['بژ روشن', 'بژ طبیعی', 'بژ تیره', 'عسلی', 'گندمی'],
      },
    },
    {
      title: 'ریمل مای مدل Drama Volume',
      slug: 'may-drama-volume-mascara',
      description: 'ریمل حجم دهنده مای برای مژه‌های بلند و پرپشت',
      googleTitle: 'خرید ریمل مای درام ولوم',
      currentPrice: 385000,
      oldPrice: null,
      weight: 30,
      length: 40,
      width: 40,
      height: 120,
      isPublished: true,
      isAvailable: true,
      isMostPopular: true,
      isInDiscount: false,
      isDailyOffer: false,
      isFragile: false,
      brandId: mayBrand?.id,
      categoryId: eyeMakeupCategory?.id,
      aiKeywords: ['ریمل', 'مای', 'آرایش چشم', 'حجم دهنده'],
      gallery: ['/images/products/may-mascara.jpg'],
      technicalInfo: {
        حجم: '8 میلی‌لیتر',
        نوع: 'حجم دهنده',
        'نوع برس': 'سیلیکونی',
        ماندگاری: '12 ساعت',
      },

      variants: {
        رنگ: ['مشکی', 'قهوه‌ای', 'آبی', 'بنفش'],
      },
    },
    {
      title: 'رژ لب مدادی کالیستا مدل Super Matte',
      slug: 'callista-super-matte-lip-liner',
      description: 'رژلب مدادی مات کالیستا با دوام بالا',
      googleTitle: 'خرید رژلب مدادی کالیستا',
      currentPrice: 195000,
      oldPrice: 230000,
      weight: 20,
      length: 30,
      width: 30,
      height: 120,
      isPublished: true,
      isAvailable: true,
      isMostPopular: false,
      isInDiscount: true,
      isDailyOffer: true,
      isFragile: false,
      brandId: callistaBrand?.id,
      categoryId: lipMakeupCategory?.id,
      aiKeywords: ['رژلب', 'کالیستا', 'مات', 'مدادی'],
      gallery: ['/images/products/callista-lipstick.jpg'],
      technicalInfo: {
        وزن: '1.5 گرم',
        فینیش: 'مات',
        'نوع بسته‌بندی': 'مدادی',
        ماندگاری: '8 ساعت',
      },
      variants: {
        شماره: ['01', '02', '03', '04', '05', '06', '07', '08'],
        رنگ: ['صورتی روشن', 'صورتی', 'قرمز', 'نارنجی', 'قهوه‌ای', 'بنفش', 'نود', 'قرمز تیره'],
      },
    },
    {
      title: 'ماسک صورت بیودرما مدل Hydrabio',
      slug: 'bioderma-hydrabio-face-mask',
      description: 'ماسک آبرسان و مرطوب کننده بیودرما برای پوست‌های خشک',
      googleTitle: 'خرید ماسک صورت بیودرما',
      currentPrice: 425000,
      oldPrice: null,
      weight: 100,
      length: 70,
      width: 70,
      height: 60,
      isPublished: true,
      isAvailable: true,
      isMostPopular: false,
      isInDiscount: false,
      isDailyOffer: false,
      isFragile: true,
      brandId: biodermaBrand?.id,
      categoryId: skinCareCategory?.id,
      aiKeywords: ['ماسک', 'بیودرما', 'آبرسان', 'مرطوب کننده'],
      gallery: ['/images/products/bioderma-mask.jpg'],
      technicalInfo: {
        حجم: '75 میلی‌لیتر',
        'نوع پوست': 'خشک و حساس',
        'مدت اثر': '15-20 دقیقه',
        'ساخت کشور': 'فرانسه',
      },
      variants: {
        حجم: ['75ml', '100ml'],
      },
    },
    {
      title: 'کرم ضد آفتاب ویشی SPF 50',
      slug: 'vichy-sunscreen-spf50',
      description: 'کرم ضد آفتاب ویشی با محافظت بسیار بالا',
      googleTitle: 'خرید کرم ضد آفتاب ویشی',
      currentPrice: 685000,
      oldPrice: 750000,
      weight: 100,
      length: 60,
      width: 40,
      height: 150,
      isPublished: true,
      isAvailable: true,
      isMostPopular: true,
      isInDiscount: true,
      isDailyOffer: false,
      isFragile: false,
      brandId: vichyBrand?.id,
      categoryId: skinCareCategory?.id,
      aiKeywords: ['ضد آفتاب', 'ویشی', 'SPF50', 'محافظت پوست'],
      gallery: ['/images/products/vichy-sunscreen.jpg'],
      technicalInfo: {
        حجم: '50 میلی‌لیتر',
        'نوع پوست': 'همه انواع پوست',
        SPF: '50',
        'ضد آب': 'بله',
      },
      variants: {
        حجم: ['50ml', '100ml'],
        نوع: ['رنگی', 'بی‌رنگ'],
      },
    },
    {
      title: 'سرم مو لورآل مدل Elvive Extraordinary Oil',
      slug: 'loreal-elvive-hair-serum',
      description: 'سرم روغنی لورآل برای موهای خشک و آسیب دیده',
      googleTitle: 'خرید سرم مو لورآل',
      currentPrice: 395000,
      oldPrice: null,
      weight: 120,
      length: 50,
      width: 50,
      height: 150,
      isPublished: true,
      isAvailable: true,
      isMostPopular: false,
      isInDiscount: false,
      isDailyOffer: false,
      isFragile: true,
      brandId: lorealBrand?.id,
      categoryId: hairCareCategory?.id,
      aiKeywords: ['سرم مو', 'لورآل', 'روغن مو', 'ترمیم'],
      gallery: ['/images/products/loreal-serum.jpg'],
      technicalInfo: {
        حجم: '100 میلی‌لیتر',
        'مناسب برای': 'موهای خشک و آسیب دیده',
        'عصاره فعال': 'روغن‌های طبیعی',
        'ساخت کشور': 'فرانسه',
      },
      variants: {
        حجم: ['50ml', '100ml'],
      },
    },
    {
      title: 'تونر پاک کننده گارنیر با عصاره گل رز',
      slug: 'garnier-rose-toner',
      description: 'تونر پاک کننده و آبرسان گارنیر برای انواع پوست',
      googleTitle: 'خرید تونر گارنیر',
      currentPrice: 315000,
      oldPrice: 350000,
      weight: 250,
      length: 70,
      width: 70,
      height: 180,
      isPublished: true,
      isAvailable: true,
      isMostPopular: false,
      isInDiscount: true,
      isDailyOffer: false,
      isFragile: false,
      brandId: garnierBrand?.id,
      categoryId: skinCareCategory?.id,
      aiKeywords: ['تونر', 'گارنیر', 'پاک کننده', 'گل رز'],
      gallery: ['/images/products/garnier-toner.jpg'],
      technicalInfo: {
        حجم: '200 میلی‌لیتر',
        'نوع پوست': 'همه انواع پوست',
        'عصاره اصلی': 'گل رز',
        'ساخت کشور': 'فرانسه',
      },
      variants: {
        حجم: ['125ml', '200ml', '400ml'],
        نوع: ['گل رز', 'چای سبز', 'آلوئه ورا'],
      },
    },
    {
      title: 'پالت سایه نوت مدل Fashion Eye Shadow',
      slug: 'note-fashion-eyeshadow-palette',
      description: 'پالت 12 رنگ سایه چشم نوت',
      googleTitle: 'خرید پالت سایه نوت',
      currentPrice: 625000,
      oldPrice: null,
      weight: 80,
      length: 100,
      width: 80,
      height: 20,
      isPublished: true,
      isAvailable: true,
      isMostPopular: true,
      isInDiscount: false,
      isDailyOffer: false,
      isFragile: true,
      brandId: noteBrand?.id,
      categoryId: eyeMakeupCategory?.id,
      aiKeywords: ['پالت سایه', 'نوت', 'آرایش چشم', 'سایه'],
      gallery: ['/images/products/note-palette.jpg'],
      technicalInfo: {
        'تعداد رنگ': '12',
        'نوع بافت': 'مات و شیمر',
        وزن: '14 گرم',
        'ساخت کشور': 'ترکیه',
      },
      variants: {
        شماره: ['01', '02', '03'],
        طیف: ['گرم', 'سرد', 'خنثی'],
      },
    },
  ];

  for (const productData of products) {
    const product = await db.product.upsert({
      where: { slug: productData.slug },
      update: {},
      create: {
        title: productData.title,
        slug: productData.slug,
        description: productData.description,
        googleTitle: productData.googleTitle,
        currentPrice: productData.currentPrice,
        oldPrice: productData.oldPrice ?? null,
        weight: productData.weight,
        length: productData.length,
        width: productData.width,
        height: productData.height,
        isPublished: productData.isPublished,
        isAvailable: productData.isAvailable,
        isMostPopular: productData.isMostPopular,
        isInDiscount: productData.isInDiscount,
        isDailyOffer: productData.isDailyOffer,
        isFragile: productData.isFragile,
        brandId: productData.brandId,
        categoryId: productData.categoryId,
        aiKeywords: productData.aiKeywords,
        gallery: productData.gallery,
        technicalInfo: productData.technicalInfo as any,
        variants: productData.variants as any,
      },
    });
  }

  console.log(`products imported successfully. (${products.length} items)`);
  console.log('✅ products imported. length: ', products.length);
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
