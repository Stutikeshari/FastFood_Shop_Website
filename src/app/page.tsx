import Homepage from '@/components/HomePage/Homepage';
import Menus from '@/components/Menus/Menus';
import ShopCards from '@/components/Shops/Shops';
import About from '@/components/AboutUs/About';

export default function Home() {
  return (
    <div>
    <Homepage />
    <ShopCards />
    <Menus />
    <About />
    </div>
  );
}
