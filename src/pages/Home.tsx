import { FlashList } from '@shopify/flash-list';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BreweryCard } from '@/components/BreweryCard';
import { palette } from '@/theme/colors';
import { Brewery } from '@/types/brewery';
import { getBreweries } from '@/utils/api';
import { moderateScale } from '@/utils/responsiveMetrics';

const PER_PAGE = 10;

const Home = () => {
    const [breweries, setBreweries] = useState<Brewery[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const loadingRef = useRef(false);

    const sortedBreweries = useMemo(
        () => [...breweries].sort((a, b) => a.name.localeCompare(b.name)),
        [breweries]
    );

    const fetchBreweries = useCallback(
        async (pageNum: number) => {
            if (!hasMore || loadingRef.current) return;

            setLoading(true);
            loadingRef.current = true;
            setError(null);

            try {
                const data = await getBreweries(pageNum, PER_PAGE);
                if (!Array.isArray(data)) throw new Error('Unexpected response format');

                setHasMore(data.length === PER_PAGE);

                setBreweries(prev => (pageNum === 1 ? data : [...prev, ...data]));
                setPage(pageNum);
            } catch (err: any) {
                console.error('Fetch breweries error:', err);
                setError(err.message || 'Error fetching breweries');
            } finally {
                setLoading(false);
                loadingRef.current = false;
            }
        },
        [hasMore]
    );

    useEffect(() => {
        fetchBreweries(1);
    }, [fetchBreweries]);

    const renderItem = useCallback(
        ({ item }: { item: Brewery }) => (
            <BreweryCard
                brewery={item}
                onPress={() => console.log('Brewery selected:', item.name)}
            />
        ),
        []
    );

    const renderFooter = useCallback(() => {
        return loading ? (
            <View style={styles.footer}>
                <ActivityIndicator size="large" color={palette.blueDark} />
            </View>
        ) : null;
    }, [loading]);

    const handleEndReached = useCallback(() => {
        if (!loading && hasMore) fetchBreweries(page + 1);
    }, [loading, hasMore, page, fetchBreweries]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Breweries</Text>
            </View>

            {error && (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            )}

            <View style={styles.listContainer}>
                <FlashList<Brewery>
                    data={sortedBreweries}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    onEndReached={handleEndReached}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={renderFooter}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        !loading ? (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>No breweries found.</Text>
                            </View>
                        ) : null
                    }
                />
            </View>
        </SafeAreaView>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: palette.white,
    },
    header: {
        padding: moderateScale(8),
        borderBottomWidth: 1,
        borderBottomColor: palette.grayLight,
        alignItems: 'center',
        backgroundColor: palette.gray,
    },
    title: {
        fontSize: moderateScale(28),
        fontWeight: '800',
        color: palette.grayInk,
        textAlign: 'center',
        letterSpacing: 1,
        marginVertical: moderateScale(4),
    },
    listContent: {
        padding: moderateScale(16),
    },
    footer: {
        padding: moderateScale(16),
        alignItems: 'center',
    },
    errorContainer: {
        padding: moderateScale(16),
        backgroundColor: palette.redLight,
        borderRadius: 8,
        margin: moderateScale(16),
    },
    errorText: {
        color: palette.red,
        fontSize: moderateScale(14),
        textAlign: 'center',
    },
    listContainer: {
        flex: 1,
    },
    emptyContainer: {
        padding: moderateScale(16),
        alignItems: 'center',
    },
    emptyText: {
        fontSize: moderateScale(14),
        color: palette.grayInk,
    },
});
