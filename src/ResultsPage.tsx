interface ResultsPageProps {
  title: string;
}

export const ResultsPage = ({ title }: ResultsPageProps) => {
  return (
    <main className="container">
      <h1>{title}</h1>
      <p>The results screen will render here.</p>
    </main>
  );
};
