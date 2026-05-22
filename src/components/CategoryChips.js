import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet
} from "react-native"

const CategoryChips = ({ categories, selected, onSelect }) => {
    return (
        // horizontal ScrollView = like Row + horizontalScroll in Compose
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.scroll}
            contentContainerStyle={styles.container}
        >
            {categories.map(category => {
                const isSelected = selected.toLowerCase() === category.toLowerCase()
                return (
                    <TouchableOpacity
                        key={category}
                        onPress={() => onSelect(category)}
                        style={[
                            styles.chip,
                            isSelected && styles.chipSelected  // conditional style
                        ]}
                    >
                        <Text style={[
                            styles.chipText,
                            isSelected && styles.chipTextSelected
                        ]}>
                            {category}
                        </Text>
                    </TouchableOpacity>
                )
            })}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 0   // don't expand vertically
    },
    container: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        gap: 8
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: "#f1f3f4"
    },
    chipSelected: {
        backgroundColor: "#1a73e8"
    },
    chipText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#333"
    },
    chipTextSelected: {
        color: "white"
    }
})

export default CategoryChips