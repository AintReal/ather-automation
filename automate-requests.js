const { chromium } = require('playwright');

async function automateRequests() {
    console.log('Starting automation...');
    
    const browser = await chromium.launch({ 
        headless: false
    });
    
    const context = await browser.newContext();
    const page = await context.newPage();
    
    try {
        const url = 'https://jch.org.sa/sys';
        console.log(`Navigating to ${url}...`);
        await page.goto(url);
        
        console.log('\nPAUSED - Please login manually now!');
        console.log('Login in the browser that just opened');
        console.log('Navigate to the "المشاريع المرفوضة" page');
        console.log('Make sure you can see the TABLE with all the requests');
        console.log('DO NOT CLICK ANYTHING - just login and navigate, then wait');
        console.log('\nWaiting 30 seconds for you to login...\n');
        console.log('If you need to STOP, press Ctrl+C in the terminal!\n');
        
        await page.waitForTimeout(30000);
        
        console.log('Resuming automation...');
        console.log('Current URL:', page.url());
        
        if (!page.url().includes('process-16')) {
            throw new Error('NOT ON THE CORRECT PAGE! URL should contain "process-16"');
        }
        
        const totalRequests = await page.locator('tbody tr').count();
        console.log(`Found ${totalRequests} requests to process`);
        
        const requestsToProcess = totalRequests;
        console.log(`FULL SPEED AHEAD: Processing ALL ${requestsToProcess} requests!`);
        console.log(`Starting in 3 seconds... (Press Ctrl+C NOW if you want to cancel!)\n`);
        await page.waitForTimeout(3000);
        
        const startTime = Date.now();
        for (let i = 0; i < requestsToProcess; i++) {
            
            try {
                await page.getByRole('link', { name: 'عرض' }).first().click();
                
                await page.waitForLoadState('networkidle', { timeout: 5000 });
                
                await page.getByRole('link', { name: 'الإجراء', exact: true }).click();
                
                await page.getByRole('link', { name: 'رفض المشروع' }).click();
                
                await page.getByRole('button', { name: 'رفض المشروع' }).click();
                
                await page.waitForLoadState('networkidle', { timeout: 5000 });
                
                if ((i + 1) % 10 === 0) {
                    const progress = ((i + 1) / requestsToProcess * 100).toFixed(1);
                    console.log(`[${progress}%] Completed ${i + 1}/${requestsToProcess} requests`);
                }
                
            } catch (error) {
                console.error(`   Error processing request ${i + 1}:`, error.message);
                
                if (!error.message.includes('closed')) {
                    try {
                        await page.screenshot({ path: `error-request-${i + 1}.png` });
                        console.log(`   Screenshot saved as error-request-${i + 1}.png`);
                    } catch (screenshotError) {

                    }
                }
                
                if (error.message.includes('closed')) {
                    console.log(`\nBrowser closed unexpectedly. Processed ${i} requests this run.`);
                    break;
                }
                
                continue;
            }
        }
        
        const endTime = Date.now();
        const totalSeconds = Math.round((endTime - startTime) / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        
        console.log('\nALL DONE! All requests have been processed!');
        console.log(`Total time: ${minutes}m ${seconds}s`);
        console.log(`Average: ${(totalSeconds / requestsToProcess).toFixed(1)}s per request`);
        
    } catch (error) {
        console.error('Error occurred:', error.message);
        await page.screenshot({ path: 'error-screenshot.png' });
        console.log('Screenshot saved as error-screenshot.png');
    } finally {
        await page.waitForTimeout(5000);
        await browser.close();
    }
}

automateRequests().catch(console.error);
