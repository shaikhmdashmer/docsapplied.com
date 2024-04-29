// export const BASE_WP_URL = 'https://wp.docsapplied.com/';

const dev = process.env.NODE_ENV !== 'production';
export const BASEPATH = dev ? 'https://wp.docsapplied.com/' : 'https://wp.docsapplied.com/';