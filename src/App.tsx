import Card, { CardContent, CardHeader } from "./components/Card.tsx";
import Header from "./components/Header.tsx";
import Form, { type FormInput } from "./components/Form.tsx";
import Button from "./components/Button.tsx";
import Hero from "./components/Hero.tsx";
import NavBar, { type NavBarLinks } from "./components/NavBar.tsx";

export default function App() {
  const formInputs: FormInput[] = [
    { id: 1, name: "name", type: "text", placeholder: "Name", label: "Name" },
    {
      id: 2,
      name: "email",
      type: "email",
      placeholder: "Email",
      label: "Email",
    },
    {
      id: 3,
      name: "birthday",
      type: "date",
      placeholder: "Birthday",
      label: "Birthday",
    },
    {
      id: 4,
      name: "password",
      type: "password",
      placeholder: "Password",
      label: "Password",
    },
    {
      id: 5,
      name: "confirmPassword",
      type: "password",
      placeholder: "Confirm Password",
      label: "Confirm Password",
    },
  ];

  const navLinks: NavBarLinks[] = [
    {
      label: "Features",
      href: "#hero-section",
    },
    {
      label: "Pricing",
      href: "#",
    },
    { label: "Contact", href: "#" },
  ];

  return (
    <>
      <Header>
        <NavBar links={navLinks} className={"hidden md:flex"} />
      </Header>
      <article
        className={"flex flex-col items-center gap-10 px-2 sm:px-6 w-full"}
      >
        <Form inputs={formInputs}></Form>
        <Hero>
          <Card className={"flex-1"}>
            <CardHeader>Sharp Heading</CardHeader>
            <CardContent>
              This text is muted to improve legibility and user experience.
            </CardContent>
            <Button onClick={() => console.log("Thee button's been clicked")}>
              See more
            </Button>
          </Card>
        </Hero>
      </article>
    </>
  );
}
