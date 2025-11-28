const CAT_ENDPOINT_RANDOM_FACT = 'https://catfact.ninja/fact'


export const getRandomFact = async () => {
    const res = await fetch(CAT_ENDPOINT_RANDOM_FACT)
    const data = await res.json()
    const { fact } = data
    return fact
}


export const getImageUrlWithFact = async (url_img_with_fact) =>{    
    const res = await fetch(url_img_with_fact)
    const response = await res.json()
    const { url } = response
    return url    
}

// fetch(`https://cataas.com/cat/says/${firstWord}?fontSize=50&fontColor=red&json=true`)
        //     .then(res => res.json())
        //     .then(response => {
        //         console.log(response)
        //         const { url } = response
        //         setImageUrl(url)
        //     })