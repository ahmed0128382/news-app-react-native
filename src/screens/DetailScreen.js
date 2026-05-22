import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Linking,
    StyleSheet,
    Share
} from "react-native"
import { Image } from "expo-image"

const formatDate = (isoDate) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric"
    })
}

const DetailScreen = ({ route, navigation }) => {

    // route.params = data passed from HomeScreen
    // like backStackEntry.arguments in Android
    const { article } = route.params

    // Open URL in browser — like Intent in Android / Link in SwiftUI
    const openArticle = async () => {
        const canOpen = await Linking.canOpenURL(article.url)
        if (canOpen) {
            await Linking.openURL(article.url)
        }
    }

    // Share article — built-in share sheet
    const shareArticle = async () => {
        await Share.share({
            message: `${article.title}\n\n${article.url}`
        })
    }

    return (
        <ScrollView style={styles.container}>

            {/* Hero image */}
            {article.urlToImage && (
                <Image
                    source={{ uri: article.urlToImage }}
                    style={styles.heroImage}
                    contentFit="cover"
                />
            )}

            <View style={styles.content}>

                {/* Source + date */}
                <View style={styles.metaRow}>
                    <Text style={styles.source}>{article.source?.name}</Text>
                    <Text style={styles.date}>{formatDate(article.publishedAt)}</Text>
                </View>

                {/* Title */}
                <Text style={styles.title}>{article.title}</Text>

                {/* Author */}
                {article.author && (
                    <Text style={styles.author}>By {article.author}</Text>
                )}

                <View style={styles.divider} />

                {/* Description */}
                {article.description && (
                    <Text style={styles.description}>{article.description}</Text>
                )}

                {/* Content */}
                {article.content && (
                    <Text style={styles.body}>
                        {article.content.replace(/\[\+\d+ chars\]/, "...")}
                    </Text>
                )}

                {/* Read Full Article */}
                <TouchableOpacity style={styles.readButton} onPress={openArticle}>
                    <Text style={styles.readButtonText}>Read Full Article</Text>
                </TouchableOpacity>

                {/* Share button */}
                <TouchableOpacity style={styles.shareButton} onPress={shareArticle}>
                    <Text style={styles.shareButtonText}>Share Article</Text>
                </TouchableOpacity>

            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white"
    },
    heroImage: {
        width: "100%",
        height: 250
    },
    content: {
        padding: 20,
        gap: 12
    },
    metaRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    source: {
        color: "#1a73e8",
        fontWeight: "700",
        fontSize: 13
    },
    date: {
        color: "#888",
        fontSize: 13
    },
    title: {
        fontSize: 22,
        fontWeight: "700",
        lineHeight: 30,
        color: "#1c1b1f"
    },
    author: {
        color: "#666",
        fontSize: 14
    },
    divider: {
        height: 1,
        backgroundColor: "#eee",
        marginVertical: 4
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: "#333"
    },
    body: {
        fontSize: 15,
        lineHeight: 24,
        color: "#555"
    },
    readButton: {
        backgroundColor: "#1a73e8",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 8
    },
    readButtonText: {
        color: "white",
        fontWeight: "700",
        fontSize: 16
    },
    shareButton: {
        backgroundColor: "#f1f3f4",
        padding: 16,
        borderRadius: 12,
        alignItems: "center"
    },
    shareButtonText: {
        color: "#1a73e8",
        fontWeight: "700",
        fontSize: 16
    }
})

export default DetailScreen