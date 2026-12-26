export const getAllWorkout = async ()=>{
    const res = await fetch('https://api.abcz.workers.dev/api/fitlog', {
         cache: "force-cache"})
    return res.json();
}