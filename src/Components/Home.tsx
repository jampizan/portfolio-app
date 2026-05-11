
export default function Home() {
    const styles = {
      container: {
        backgroundColor: "#ffffff", 
        color: "#000000",
        minHeight: "100vh",
        fontFamily: "Victor Mono",
        textAlign: "center" as const,
      },
      header: {
        backgroundColor: "#000000", 
        padding: "20px 60px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
      },
      navLink: {
        color: "#000000",
        textDecoration: "none",
        fontSize: "0.95rem",
        fontWeight: "500",
        transition: "0.3s",
      },
      textSection: {
        maxWidth: "2000px",
        textAlign: "center" as const,
      },
      title: {
        fontSize: "80px",
        fontWeight: "800",
        margin: 20,
        lineHeight: "1.1",
        letterSpacing: "-2px",
        textAlign: "center" as const,
      },
      description: {
        fontSize: "1.2rem",
        lineHeight: "5",
        color: "#000000",
        fontWeight: "500",
        textAlign: "center" as const,
      },
    };

    return (
      <div style={styles.container}>

          <div style={styles.textSection}>
              <h1 style={styles.title}>
                My Portfolio
              </h1>
            </div>
       
            <p style={styles.description}>
              I am Jamaica Vildan Pizan, 21 years old from Camalaniugan, Cagayan. I am a
            Information Technology student in University of Baguio. 
              </p>
          </div>
    );
  }