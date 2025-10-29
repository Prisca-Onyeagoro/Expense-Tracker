import Image from "next/image";
import NavigationBar from "../../components/NavigationBar";
import Hero from "../../components/Hero";
import UserForm from "../../components/Form";

export default function Home() {
  return (
    <div>
      <div>
        <Hero />
        <UserForm />
      </div>
    </div>
  );
}
