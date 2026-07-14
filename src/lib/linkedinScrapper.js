import puppeteer from 'puppeteer';

export async function scrapper(url) {
    const browser = await puppeteer.launch({
        headless: true,
        defaultViewport: null,
        args: ['--start-maximized']
    });
    const page = await browser.newPage();

    try {
        console.log('Navigating to LinkedIn login page...');
        await page.goto('https://linkedin.com/login', { waitUntil: 'networkidle2' });

        // credential input
        console.log('Logging in to LinkedIn...');
        await page.type('#username', process.env.LINKEDIN_USERNAME, { delay: Math.random() * 100 + 50 });
        await page.type('#password', process.env.LINKEDIN_PASSWORD, { delay: Math.random() * 100 + 50 });

        await Promise.all([
            page.click('button[type="submit"]'),
            page.waitForNavigation({ waitUntil: 'networkidle2' }),
        ]);
        console.log('Logged in to LinkedIn successfully.');
    }
    catch (error) {
        console.error('Error scraping LinkedIn profile:', error);
    }
    finally {
        // await browser.close();
    }
}