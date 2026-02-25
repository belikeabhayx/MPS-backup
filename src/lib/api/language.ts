import { cookies } from 'next/headers';

export async function getLanguage() {
    try {
        const cookieStore = await cookies();
        const locale = cookieStore.get('NEXT_LOCALE')?.value;
        return locale || 'en';
    } catch (e) {
        // If cookies() is called in an unsupported scope (e.g. some static generations),
        // default to 'en'.
        return 'en';
    }
}
