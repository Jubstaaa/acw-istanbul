import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
    faBolt,
    faCamera,
    faCode,
    faPaintbrush,
    faRocket,
    faThumbsUp,
    faUsers,
    faVideo,
} from '@fortawesome/free-solid-svg-icons'

export const pictoBySlug: Record<string, string> = {
    'grafik-tasarim': '/assets/images/picto01.png',
    'icerik-yonetimi-ve-seo-calismalari': '/assets/images/seo-analizi.png',
    'pr-ve-organizasyon': '/assets/images/picto06.png',
    'reklam-fotografciligi': '/assets/images/picto05.png',
    'sosyal-medya-yonetimi': '/assets/images/picto03.png',
    'tanitim-ve-reklam-filmi': '/assets/images/picto02.png',
    'web-tasarim-ve-e-ticaret-yazilim': '/assets/images/picto04.png',
    'yapay-zeka': '/assets/images/yapay-zeka.png',
}

export const listIconBySlug: Record<string, IconDefinition> = {
    'grafik-tasarim': faPaintbrush,
    'icerik-yonetimi-ve-seo-calismalari': faRocket,
    'pr-ve-organizasyon': faUsers,
    'reklam-fotografciligi': faCamera,
    'sosyal-medya-yonetimi': faThumbsUp,
    'tanitim-ve-reklam-filmi': faVideo,
    'web-tasarim-ve-e-ticaret-yazilim': faCode,
    'yapay-zeka': faBolt,
}
