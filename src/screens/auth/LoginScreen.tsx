import { AccessibleText as Text } from '../../components/AccessibleText';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField, JournalHeader, PaperCard, PrimaryButton, ScrapbookScreen, SecondaryButton } from '../../components';
import { EmailVerificationRequiredError, login } from '../../services/authService';
import { useAuth } from '../../contexts/AuthContext';
import { colors } from '../../theme/palette';
import type { AuthStackParamList } from '../../types';
import { friendlyFirebaseError } from '../../utils/firebaseErrors';
import { isValidEmail } from '../../utils/validation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const { refreshAccount } = useAuth();
  const [identifier, setIdentifier] = useState(route.params?.email ?? '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = async () => {
    if (!isValidEmail(identifier) || !password) return Alert.alert('Confira os dados', 'Informe um e-mail válido e sua senha.');
    setLoading(true);
    try { await login(identifier, password); await refreshAccount(); }
    catch (error) {
      if (error instanceof EmailVerificationRequiredError) {
        navigation.navigate('EmailSent', { email: error.email });
      } else {
        Alert.alert('Não foi possível entrar', friendlyFirebaseError(error));
      }
    }
    finally { setLoading(false); }
  };

  return (
    <ScrapbookScreen keyboard contentStyle={styles.content}>
      <JournalHeader eyebrow="Seu diário de viagem" title="Bem-vindo ao Memora" subtitle="Entre para revisitar lugares, sentimentos e histórias que merecem ficar." />
      <PaperCard style={styles.card}>
        <FormField label="E-mail" value={identifier} onChangeText={setIdentifier} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="email@exemplo.com" />
        <FormField label="Senha" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} autoComplete="current-password" />
        <Pressable onPress={() => setShowPassword((value) => !value)} accessibilityRole="button"><Text style={styles.registerText}>{showPassword ? 'Ocultar senha' : 'Mostrar senha'}</Text></Pressable>
        <PrimaryButton label="Entrar no meu diário" onPress={submit} loading={loading} />
        <SecondaryButton label="Esqueci minha senha" onPress={() => navigation.navigate('ForgotPassword')} />
      </PaperCard>
      <View style={styles.register}>
        <Text style={styles.registerText}>Ainda não tem um diário?</Text>
        <SecondaryButton label="Criar uma conta" onPress={() => navigation.navigate('RegisterChoice')} />
      </View>
    </ScrapbookScreen>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: 'center', flexGrow: 1 },
  card: { gap: 16 },
  register: { gap: 10 },
  registerText: { color: colors.inkSoft, textAlign: 'center' },
});
