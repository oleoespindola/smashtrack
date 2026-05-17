import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function header() {
    return (
        <View style={styles.container}>
            <View>
                <Text style={[styles.font, styles.title]}>
                    SmashTrack
                </Text>
                <Text style={[styles.font, styles.subtitle]}>
                    pro badminton coaching
                </Text>
            </View>
            <View style={styles.row}>
                <Pressable style={[styles.commonButton, styles.primaryButton]}>
                    <Image source={require("./lightning.png")} style={styles.primaryButtonIcon}></Image>
                    <Text style={styles.TextButton}>Open Court Borard</Text>
                </Pressable>
                <Pressable style={[styles.commonButton, styles.secondaryButton]}>
                    <Text style={styles.TextButton}>Start Match</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#0e122c",
        borderRadius: 10,
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        alignItems: "center",
        paddingVertical: 20,
        rowGap: 10,
    },
    font: {
        color: "#ffffff"
    },
    title: {
        fontWeight: 700,
        fontSize: 30
    },
    subtitle: {
        fontWeight: 600,
        fontSize: 14,
        fontStyle: "italic",
        color: "#aaaaaa"
    },
    row: {
        flexDirection: "row",
        columnGap: 10,
        paddingHorizontal: 10
    },
    TextButton: {
        color: "#ffffff",
        fontWeight: 700,
        fontSize: 14
    },
    commonButton: {
        borderRadius: 10,
        padding: 10,
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    primaryButton: {
        backgroundColor: "#7c3aed",
        flexDirection: "row",
        columnGap: 4,
        alignItems: "center"
    },
    primaryButtonIcon: {
        width: 16,
        height: 16,
    },
    secondaryButton: {
        backgroundColor: "#ffffff20",
        borderColor: "#ffffff",
        borderWidth: 1
    },
})
