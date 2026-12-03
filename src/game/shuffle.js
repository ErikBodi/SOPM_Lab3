// Interogare API Random.org pentru reordonarea elementelor
export async function shuffleWithRandomOrg(items) {
    if (!items || items.length <= 1) return items;
    
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // Max 3 secunde pentru răspuns

        const response = await fetch(`https://www.random.org/sequences/?min=0&max=${items.length - 1}&col=1&format=plain&rnd=new`, {
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!response.ok) throw new Error('Random.org API error');

        const text = await response.text();
        const indices = text.trim().split(/\s+/).map(Number);

        if (indices.length === items.length) {
            return indices.map(i => items[i]);
        }
    } catch (e) {
        console.warn('API Random.org inaccesibil, se folosește randomizarea locală:', e.message);
    }

    // Fallback local
    return shuffleLocal([...items]);
}

function shuffleLocal(items) {
    for (let index = items.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [items[index], items[randomIndex]] = [items[randomIndex], items[index]];
    }
    return items;
}
