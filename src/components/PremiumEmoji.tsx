import React from 'react';
import { View, Image, StyleSheet, StyleProp, ImageStyle, ViewStyle, Text } from 'react-native';

export const PREMIUM_EMOJI_ASSETS: Record<string, any> = {
  custom_clubbing: require('../../assets/emojis/custom_clubbing.jpg'),
  custom_sports: require('../../assets/emojis/custom_sports.jpg'),
  custom_dating: require('../../assets/emojis/custom_dating.jpg'),
  custom_blind_date: require('../../assets/emojis/custom_blind_date.jpg'),
  custom_travel: require('../../assets/emojis/custom_travel.jpg'),
  custom_gaming: require('../../assets/emojis/custom_gaming.jpg'),
  custom_restaurant: require('../../assets/emojis/custom_restaurant.jpg'),
  clubbing: require('../../assets/emojis/custom_clubbing.jpg'),
  sports: require('../../assets/emojis/custom_sports.jpg'),
  dating: require('../../assets/emojis/custom_dating.jpg'),
  blind_date: require('../../assets/emojis/custom_blind_date.jpg'),
  travel: require('../../assets/emojis/custom_travel.jpg'),
  gaming: require('../../assets/emojis/custom_gaming.jpg'),
  party_popper: require('../../assets/emojis/party_popper.png'),
  trophy: require('../../assets/emojis/trophy.png'),
  heart: require('../../assets/emojis/heart.png'),
  heart_arrow: require('../../assets/emojis/heart_arrow.png'),
  eyes: require('../../assets/emojis/eyes.png'),
  sunglasses: require('../../assets/emojis/sunglasses.png'),
  airplane: require('../../assets/emojis/airplane.png'),
  gamepad: require('../../assets/emojis/gamepad.png'),
  restaurant: require('../../assets/emojis/restaurant.png'),
  lightning: require('../../assets/emojis/lightning.png'),
  fire: require('../../assets/emojis/fire.png'),
  sparkles: require('../../assets/emojis/sparkles.png'),
  dice: require('../../assets/emojis/dice.png'),
  stopwatch: require('../../assets/emojis/stopwatch.png'),
  glasses: require('../../assets/emojis/glasses.png'),
  star: require('../../assets/emojis/star.png'),
  check: require('../../assets/emojis/check.png'),
  cross: require('../../assets/emojis/cross.png'),
  shield: require('../../assets/emojis/shield.png'),
  crystal_ball: require('../../assets/emojis/crystal_ball.png'),
  pizza: require('../../assets/emojis/pizza.png'),
  headphones: require('../../assets/emojis/headphones.png'),
  cocktail: require('../../assets/emojis/cocktail.png'),
  popcorn: require('../../assets/emojis/popcorn.png'),
  wave: require('../../assets/emojis/wave.png'),
  speech: require('../../assets/emojis/speech.png'),
  padel: require('../../assets/emojis/padel.png'),
  runner: require('../../assets/emojis/runner.png'),
};

export type PremiumEmojiKey = keyof typeof PREMIUM_EMOJI_ASSETS;

// Mapping standard unicode emojis to high-definition bespoke 3D assets
export const UNICODE_TO_PREMIUM_MAP: Record<string, PremiumEmojiKey> = {
  '🎉': 'custom_clubbing',
  '🪩': 'custom_clubbing',
  '🏆': 'custom_sports',
  '⚽': 'custom_sports',
  '❤️': 'custom_dating',
  '💘': 'custom_dating',
  '💖': 'custom_dating',
  '👀': 'custom_blind_date',
  '🕶️': 'custom_blind_date',
  '😎': 'custom_blind_date',
  '✈️': 'custom_travel',
  '🎮': 'custom_gaming',
  '🍽️': 'custom_restaurant',
  '🍴': 'custom_restaurant',
  '⚡': 'lightning',
  '🔥': 'fire',
  '✨': 'sparkles',
  '🎲': 'dice',
  '⏱️': 'stopwatch',
  '⏰': 'stopwatch',
  '🥂': 'glasses',
  '🍸': 'cocktail',
  '⭐': 'star',
  '★': 'star',
  '🟢': 'check',
  '✅': 'check',
  '⚪': 'cross',
  '❌': 'cross',
  '🛡️': 'shield',
  '🔮': 'crystal_ball',
  '🎾': 'padel',
  '🍕': 'pizza',
  '🎧': 'headphones',
  '🍿': 'popcorn',
  '👋': 'wave',
  '💬': 'speech',
  '🏃‍♂️': 'runner',
  '🏃': 'runner',
};

interface PremiumEmojiProps {
  name: string; // can be key like 'custom_clubbing', 'fire', or standard unicode like '🔥'
  size?: number;
  style?: StyleProp<ImageStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  glowing?: boolean;
  glowColor?: string;
  borderRadius?: number;
}

export function resolvePremiumEmojiSource(name: string) {
  if (PREMIUM_EMOJI_ASSETS[name]) {
    return PREMIUM_EMOJI_ASSETS[name];
  }
  const mappedKey = UNICODE_TO_PREMIUM_MAP[name];
  if (mappedKey && PREMIUM_EMOJI_ASSETS[mappedKey]) {
    return PREMIUM_EMOJI_ASSETS[mappedKey];
  }
  return null;
}

export default function PremiumEmoji({
  name,
  size = 24,
  style,
  containerStyle,
  glowing = false,
  glowColor = 'rgba(255, 255, 255, 0.2)',
  borderRadius,
}: PremiumEmojiProps) {
  const source = resolvePremiumEmojiSource(name);

  if (!source) {
    // Graceful fallback to text emoji if no 3D asset exists
    return (
      <View style={[styles.center, containerStyle]}>
        <Text style={{ fontSize: size * 0.85, lineHeight: size }}>{name}</Text>
      </View>
    );
  }

  const isCustomAsset =
    typeof name === 'string' &&
    (name.startsWith('custom_') ||
      ['clubbing', 'sports', 'dating', 'blind_date', 'travel', 'gaming', 'restaurant'].includes(name) ||
      ['🎉', '🪩', '🏆', '⚽', '❤️', '💘', '💖', '👀', '🕶️', '😎', '✈️', '🎮', '🍽️', '🍴'].includes(name));

  const computedRadius =
    borderRadius !== undefined ? borderRadius : isCustomAsset ? Math.round(size * 0.22) : 0;

  return (
    <View
      style={[
        styles.center,
        { width: size, height: size },
        glowing && {
          shadowColor: glowColor,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: size * 0.35,
          elevation: 6,
        },
        containerStyle,
      ]}
    >
      <Image
        source={source}
        style={[
          {
            width: size,
            height: size,
            resizeMode: isCustomAsset ? 'cover' : 'contain',
            borderRadius: computedRadius,
          },
          style,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
