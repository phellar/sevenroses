import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageHero title="We can’t find that page" lead="The link may be old, or the address may have a typo.">
      <Button href="/" variant="white" arrow>
        Go to the homepage
      </Button>
    </PageHero>
  );
}
