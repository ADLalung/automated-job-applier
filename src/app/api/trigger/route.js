import { nextResponse } from 'next/server';
import { scrapper } from '@/lib/linkedinScrapper';

export async function GET(){
    try{
        console.log('Scrapping LinkedIn profile...');
        await scrapper('https://www.linkedin.com/in/your-profile-url');
        return nextResponse.json({
            success: true,
            message: 'Scrapped successfully'
        })
    }
    catch(error){
        console.error('Error in GET request:', error);
        return nextResponse.json({ success: false, message: 'Failed to scrap LinkedIn profile' }, { status: 500 });
    }
}