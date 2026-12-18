import type { GetServerSideProps } from "next";
import rodapeComandos from "../constants/commands";
import { getPublicLinks, type PublicLinks } from "../data/publicLinks";
import AboutMe from "../sections/AboutMe";
import Footer from "../sections/Footer";
import Projectxs from "../sections/Projectx";
import Skills from "../sections/Skills";
import { getRandomCommand, getYearsExperience } from "../service/fancy";
import { getGithubData, type GithubData } from "../service/github";
import type { SharedPageProps } from "./_app";

type HomeProps = GithubData &
  SharedPageProps & {
    command: string;
    yearsExperience: number;
    publicLinks: PublicLinks;
  };

export default function Home({
  repos,
  profile,
  command,
  yearsExperience,
  forbiddenTopics,
  publicLinks,
  onOpenContact,
}: HomeProps) {
  return (
    <main>
      <AboutMe
        profile={profile}
        command={command}
        yearsExperience={yearsExperience}
        publicLinks={publicLinks}
      />
      <Projectxs
        repos={repos}
        forbiddenTopics={forbiddenTopics}
        publicLinks={publicLinks}
      />
      <Skills />
      <Footer onOpenContact={onOpenContact} />
    </main>
  );
}

export const getServerSideProps: GetServerSideProps<
  Omit<HomeProps, keyof SharedPageProps>
> = async () => {
  const experienceStartDate =
    process.env.EXPERIENCE_START_DATE ?? "2022-11-01";

  const [githubData, command, yearsExperience] = await Promise.all([
    getGithubData(),
    getRandomCommand(rodapeComandos),
    getYearsExperience(experienceStartDate),
  ]);

  return {
    props: {
      yearsExperience,
      command,
      repos: githubData.repos,
      profile: githubData.profile,
      forbiddenTopics: githubData.forbiddenTopics,
      publicLinks: getPublicLinks(),
    },
  };
};
