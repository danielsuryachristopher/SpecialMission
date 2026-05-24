import React from 'react'
import HomeLayouts from '../layouts/HomeLayouts'
import Hero from '../components/Molecules/Hero'
import Collection from '../components/Organisms/Collection'
import Newsletter from '../components/Organisms/Newsletter'

export default function Home() {
    return (
        <>
            <HomeLayouts>
                <Hero />
                <Collection />
                <Newsletter />
            </HomeLayouts>
        </>
    )
}
