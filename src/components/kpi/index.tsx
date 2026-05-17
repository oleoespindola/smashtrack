import { View, StyleSheet, Text } from "react-native";

interface kpiProps {
    value: string,
    description: string
}

export default function Kpi(props: kpiProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.value}>
                {props.value}
            </Text>
            <Text style={styles.description}>
                {props.description}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#ffffff",
        rowGap: 5,
        padding: 10,
        borderRadius: 10,
        boxShadow: "8px 5px 20px rgba(0, 0, 0, 0.3)"
    },
    value: {
        fontWeight: 700,
        fontSize: 18
    },
    description: {
        fontWeight: 600,
        fontSize: 12,
        color: "#5a5a5a"
    }
})
