import React from 'react';
import Banner from '../banner/Banner';
import Category from '../category/Category';
import { useLoaderData } from 'react-router';
import PopulerSkill from '../PopulerSkill/PopulerSkill';
import TopRatedProviders from '../TopRatedProviders/TopRatedProviders';
import HowItWorks from '../HowItWorks/HowitWorks';
import SponsorMarquee from '../Sponsor/Sponsor';

const Home = () => {
    const data = useLoaderData()
    // console.log(data);
    return (
        <div>
           
           <Banner ></Banner>
            <PopulerSkill data ={data}></PopulerSkill>
            <TopRatedProviders></TopRatedProviders>
            <HowItWorks></HowItWorks>
           <Category data={data}></Category>
           <SponsorMarquee></SponsorMarquee>
           
        </div>
    );
};

export default Home;