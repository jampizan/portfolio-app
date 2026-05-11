export default function Footer() {
    const styles = {
      footer: {
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "40px 60px",
        borderTop: "1px solid rgba(250, 245, 245, 0.1)",
        textAlign: "center" as const,
        fontFamily: "Victor Mono",
      },
      text: {
        fontSize: "0.9rem",
        opacity: 0.6,
        marginBottom: "10px",
      },
      location: {
        fontSize: "0.85rem",
        color: "#cc5e2b", 
        fontWeight: "500",
      }
    };
  
    return (
      <footer style={styles.footer}>
        <p style={{ fontWeight: "bold", marginBottom: "15px" }}>Mai Portfolio</p>
        <p style={styles.text}>© 2026 | Information Technology Student</p>
        <p style={styles.location}>Based in Baguio City, Philippines</p>
      </footer>
    );
  }