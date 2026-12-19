import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.blobTopRight} />
      <View style={styles.blobBottomLeft} />
      <View style={styles.blobTopLeft} />

      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>COFFEE · SUPABASE</Text>
        </View>

        <Text style={styles.title}>Alip Kocak.</Text>
        <Text style={styles.subtitle}>
          Menyeduh kopi fresh, satu cangkir dalam satu waktu.
        </Text>

        <View style={styles.cardRow}>
          <View style={styles.card}>
            <Text style={styles.cardEmoji}>☕</Text>
            <Text style={styles.cardTitle}>Fresh Brew</Text>
            <Text style={styles.cardDesc}>Diseduh dengan cinta</Text>
          </View>
          <View style={[styles.card, styles.cardGreen]}>
            <Text style={styles.cardEmoji}>🌿</Text>
            <Text style={styles.cardTitle}>Green Blend</Text>
            <Text style={styles.cardDesc}>Aroma alami & lembut</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
    alignItems: "center",
    justifyContent: "center",
  },
  blobTopRight: {
    position: "absolute",
    top: -80,
    right: -60,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#FDE8D9",
  },
  blobBottomLeft: {
    position: "absolute",
    bottom: -100,
    left: -80,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "#E4F0DC",
  },
  blobTopLeft: {
    position: "absolute",
    top: "15%",
    left: -120,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#FDF1E7",
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 24,
    zIndex: 1,
  },
  badge: {
    backgroundColor: "#6B8E4E",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 40,
    fontWeight: "800",
    color: "#5B3A29",
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#8A6B52",
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  cardRow: {
    flexDirection: "row",
    gap: 14,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    width: 150,
    alignItems: "center",
    shadowColor: "#5B3A29",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardGreen: {
    backgroundColor: "#EEF5E3",
  },
  cardEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#5B3A29",
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 11,
    color: "#8A6B52",
    textAlign: "center",
  },
});
