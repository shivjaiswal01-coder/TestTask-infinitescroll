import { useMemo } from 'react';
import { Image, ImageSourcePropType, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { internet, pin, telephone } from '@/assets/images';
import { palette } from '@/theme/colors';
import type { Brewery } from '@/types/brewery';
import { moderateScale } from '@/utils/responsiveMetrics';

interface Props {
  brewery: Brewery;
  onPress?: () => void;
  phoneIcon?: ImageSourcePropType;
}

export const BreweryCard = ({ brewery, onPress }: Props) => {

  const formatAddress = (brewery: Brewery): string => {
    const parts = [
      brewery.city,
      brewery.state,
      brewery.postal_code,
      brewery.country,
    ].filter(Boolean);
    return parts.join(', ') || 'No address available';
  };


  const address = useMemo(() => formatAddress(brewery), [brewery]);
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel={`Brewery card for ${brewery.name}`}
    >
      <View>
        <Text style={styles.name}>{brewery.name}</Text>
        <Text style={styles.type}>Type: {brewery.brewery_type}</Text>
        <Text style={styles.address}>{address}</Text>

        {brewery.phone && (
          <TouchableOpacity
            onPress={() => Linking.openURL(`tel:${brewery.phone}`)}
            style={styles.contactRow}
          >
            <Image
              source={telephone}
              style={styles.phoneIcon}
              accessibilityLabel="phone icon"
              resizeMode="contain"
            />
            <Text style={styles.contactText}>{brewery.phone}</Text>
          </TouchableOpacity>
        )}

        {brewery.website_url && (
          <TouchableOpacity
            onPress={() => Linking.openURL(brewery.website_url!)}
            style={styles.contactRow}
          >
            <Image
              source={internet}
              style={styles.phoneIcon}
              accessibilityLabel="website icon"
              resizeMode="contain"
            />
            <Text style={styles.website}>Visit Website</Text>
          </TouchableOpacity>
        )}

        {brewery.latitude && brewery.longitude && (
          <View style={styles.coordinatesRow}>
            <Image
              source={pin}
              style={styles.phoneIcon}
              accessibilityLabel="location icon"
              resizeMode="contain"
            />
            <Text style={styles.coordinates}>
              {brewery.latitude?.toFixed(4)}, {brewery.longitude?.toFixed(4)}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(16),
    borderRadius: moderateScale(12),
    backgroundColor: palette.grayLightest,
    marginBottom: moderateScale(12),
    elevation: moderateScale(2),
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
  },
  name: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    marginBottom: moderateScale(8),
    color: palette.grayDarkest,
  },
  type: {
    fontSize: moderateScale(14),
    color: palette.grayDarker,
    textTransform: 'capitalize',
    marginBottom: moderateScale(4),
  },
  address: {
    fontSize: moderateScale(14),
    color: palette.grayDark,
    marginBottom: moderateScale(8),
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(2),
  },
  coordinatesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(4),
  },
  phoneIcon: {
    width: moderateScale(14),
    height: moderateScale(12),
    marginRight: moderateScale(8),
  },
  contactText: {
    fontSize: moderateScale(14),
    color: palette.blueDark,
  },
  website: {
    fontSize: moderateScale(14),
    color: palette.blueDark,
    textDecorationLine: 'underline',
  },
  coordinates: {
    fontSize: moderateScale(12),
    color: palette.grayDarker,
  },
});
