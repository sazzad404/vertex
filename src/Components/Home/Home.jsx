import React, { useEffect } from 'react';
import Banner from '../banner/Banner';
import Category from '../category/Category';
import { useLoaderData } from 'react-router';
import PopulerSkill from '../PopulerSkill/PopulerSkill';
import TopRatedProviders from '../TopRatedProviders/TopRatedProviders';
import HowItWorks from '../HowItWorks/HowitWorks';
import SponsorMarquee from '../Sponsor/Sponsor';
import CourseOfferCard from '../CourseOfferCard/CourseOfferCard';

const Home = () => {
    const data = useLoaderData()
    useEffect(()=>{
        window.scroll(0,0)
    }, [])
    // console.log(data);
    return (
        <div>
           
           <Banner ></Banner>
           <CourseOfferCard></CourseOfferCard>
            <PopulerSkill data ={data}></PopulerSkill>
            <TopRatedProviders></TopRatedProviders>
            <HowItWorks></HowItWorks>
           <Category data={data}></Category>
           <SponsorMarquee></SponsorMarquee>
           
        </div>
    );
};

export default Home;