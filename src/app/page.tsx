import Banner from "@/components/Banner";
import TheLibrarySection from "@/components/TheLibrarySection";
import { getAllWorkout } from "@/lib/api";
import { IWorkout } from "@/types/workouts";
import Image from "next/image";




const Home = async () => {

  const workoutsData = await getAllWorkout();

  
  return (
   <div>
     
    <Banner></Banner>
    <TheLibrarySection workoutsData={workoutsData}></TheLibrarySection>

   </div>
)};
 export default Home;