import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { Image } from "expo-image"   // expo-image = like Coil, caches images

// Format date
const formatDate = (isoDate) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
    })
}

const ArticleCard = ({ article, onPress }) => {
    return (
        // TouchableOpacity = tappable container — like clickable Modifier
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.9}
        >
            {/* Thumbnail image */}
            {article.urlToImage && (
                <Image
                    source={{ uri: article.urlToImage }}
                    style={styles.image}
                    contentFit="cover"    // like ContentScale.Crop
                    transition={300}      // fade in animation
                />
            )}

            <View style={styles.content}>
                {/* Source */}
                <Text style={styles.source}>
                    {article.source?.name?.toUpperCase()}
                </Text>

                {/* Title */}
                <Text style={styles.title} numberOfLines={2}>
                    {article.title}
                </Text>

                {/* Date */}
                <Text style={styles.date}>
                    {formatDate(article.publishedAt)}
                </Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "white",
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        overflow: "hidden",
        // Shadow iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        // Shadow Android
        elevation: 3
    },
    image: {
        width: "100%",
        height: 200
    },
    content: {
        padding: 12,
        gap: 4
    },
    source: {
        fontSize: 11,
        fontWeight: "700",
        color: "#1a73e8",
        letterSpacing: 0.5
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        color: "#1c1b1f",
        lineHeight: 22
    },
    date: {
        fontSize: 12,
        color: "#888"
    }
})

export default ArticleCard