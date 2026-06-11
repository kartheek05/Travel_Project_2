import homeHero from '../assets/home_travel_hero_1781157063027.png';

function Home() {
 return (
   <div>
     <div className="home-hero" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url(${homeHero})`}}>
       <h1>Travel Explorer</h1>
       <p>
         Discover amazing destinations around the world.
       </p>
     </div>
   </div>
 );
}

export default Home;