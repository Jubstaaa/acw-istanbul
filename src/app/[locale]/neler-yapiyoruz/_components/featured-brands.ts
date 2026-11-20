import { CDN_BASE } from '@/lib/cdn'

export interface FeaturedBrand {
    logo: string
    name: string
    quoteEn: string
    quoteTr: string
}

// Rendered size of every reference logo on the page; all of them are square.
export const FEATURED_LOGO_SIZE = 110

export const FEATURED_BRANDS: FeaturedBrand[] = [
    {
        logo: `${CDN_BASE}/media/hacibaba-pasteneleri.png`,
        name: 'Hacıbaba',
        quoteEn:
            '"Working with the ACW team was a huge luck for our brand. Both creative and solution-oriented."',
        quoteTr:
            '"ACW ekibi ile çalışmak markamız için büyük bir şanstı. Hem yaratıcı hem de çözüm odaklı bir ekip."',
    },
    {
        logo: `${CDN_BASE}/media/aba-otizm.png`,
        name: 'ABA Otizm',
        quoteEn:
            '"We achieved results far beyond our expectations in social media and ad management."',
        quoteTr:
            '"Sosyal medya ve reklam yönetiminde beklentilerimizin çok üzerinde sonuçlar elde ettik."',
    },
    {
        logo: `${CDN_BASE}/media/sampion-tekstil.png`,
        name: 'Sampi10 Tekstil',
        quoteEn:
            '"Thanks to their professional approach and fast solutions, we strengthened in our export market."',
        quoteTr:
            '"Profesyonel yaklaşımları ve hızlı çözümleri sayesinde ihracat pazarımızda güçlendik."',
    },
    {
        logo: `${CDN_BASE}/media/prodor-plus.png`,
        name: 'Prodor Plus',
        quoteEn:
            '"They renewed our brand identity and brought us to a much stronger position digitally."',
        quoteTr:
            '"Marka kimliğimizi yenileyip dijitalde çok daha güçlü bir konuma getirdiler."',
    },
    {
        logo: `${CDN_BASE}/media/escarelle.png`,
        name: 'Escarelle',
        quoteEn:
            '"The transparent communication and professionalism they showed throughout the process were great."',
        quoteTr:
            '"Süreç boyunca gösterdikleri şeffaf iletişim ve profesyonellik harikaydı."',
    },
    {
        logo: `${CDN_BASE}/media/rota-concept.png`,
        name: 'Rota Concept',
        quoteEn:
            '"They added value to our projects with their innovative vision, highly recommended."',
        quoteTr:
            '"Yenilikçi vizyonları ile projelerimize değer kattılar, kesinlikle tavsiye ediyoruz."',
    },
    {
        logo: `${CDN_BASE}/media/liven-concept.png`,
        name: 'Liven Concept',
        quoteEn:
            '"They did an absolutely flawless job in design and digital marketing processes."',
        quoteTr:
            '"Tasarım ve dijital pazarlama süreçlerinde tam anlamıyla kusursuz bir iş çıkardılar."',
    },
    {
        logo: `${CDN_BASE}/media/forma-makina.png`,
        name: 'Forma Makina',
        quoteEn:
            '"They implemented the right strategies suitable for our corporate identity. Thanks ACW!"',
        quoteTr:
            '"Kurumsal kimliğimize uygun en doğru stratejileri hayata geçirdiler. Teşekkürler ACW!"',
    },
]
