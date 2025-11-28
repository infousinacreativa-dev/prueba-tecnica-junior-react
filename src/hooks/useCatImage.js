import { useEffect, useState } from "react"
import { getImageUrlWithFact } from "../services/facts.js"

export function useCatImage({ fact }) {
    const [imageUrl, setImageUrl] = useState()

    useEffect(() => {
        if (!fact) return
        const firstWord = fact.split(' ', 3).join(' ')
        const url_img_with_fact = `https://cataas.com/cat/says/${firstWord}?fontSize=50&fontColor=red&json=true`
        getImageUrlWithFact(url_img_with_fact).then(url => setImageUrl(url))
    }, [fact])

    return { imageUrl }
}