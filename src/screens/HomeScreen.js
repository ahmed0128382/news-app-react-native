// Like HomeScreen.kt or HomeView.swift
// FlatList = LazyColumn in Compose = ListView.builder in Flutter

import {
    View,
    FlatList,
    ActivityIndicator,
    StyleSheet,
    Text,
    SafeAreaView
} from "react-native"
import useNews from "../hooks/useNews"
import ArticleCard from "../components/ArticleCard"
import CategoryChips from "../components/CategoryChips"
import ErrorView from "../components/ErrorView"

const HomeScreen = ({ navigation }) => {

    const {
        articles,
        isLoading,
        error,
        selectedCategory,
        categories,
        isLoadingMore,
        isRefreshing,
        fetchNews,
        loadMore,
        refresh,
        selectCategory
    } = useNews()

    // Render each article card
    const renderItem = ({ item }) => (
        <ArticleCard
            article={item}
            onPress={() => navigation.navigate("Detail", { article: item })}
            // navigate to Detail and pass article — like navController.navigate()
        />
    )

    // Footer shown at bottom of list while loading more
    const renderFooter = () => {
        if (!isLoadingMore) return null
        return (
            <View style={styles.footer}>
                <ActivityIndicator size="small" color="#1a73e8" />
            </View>
        )
    }

    // Header = category chips above the list
    const renderHeader = () => (
        <CategoryChips
            categories={categories}
            selected={selectedCategory}
            onSelect={selectCategory}
        />
    )

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#1a73e8" />
            </View>
        )
    }

    if (error) {
        return <ErrorView message={error} onRetry={fetchNews} />
    }

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={articles}
                renderItem={renderItem}
                keyExtractor={item => item.url}   // like key= in React web
                ListHeaderComponent={renderHeader} // sticky header
                ListFooterComponent={renderFooter} // pagination spinner
                onEndReached={loadMore}            // called near bottom — pagination
                onEndReachedThreshold={0.3}        // trigger 30% before end
                refreshing={isRefreshing}          // pull to refresh state
                onRefresh={refresh}                // pull to refresh handler
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.list}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa"
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    list: {
        paddingBottom: 16
    },
    footer: {
        padding: 16,
        alignItems: "center"
    }
})

export default HomeScreen