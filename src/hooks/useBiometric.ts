import { useState, useEffect } from 'react';

interface BiometricCapabilities {
  isAvailable: boolean;
  hasFingerprint: boolean;
  hasFaceID: boolean;
  hasIris: boolean;
}

export function useBiometric() {
  const [capabilities, setCapabilities] = useState<BiometricCapabilities>({
    isAvailable: false,
    hasFingerprint: false,
    hasFaceID: false,
    hasIris: false
  });
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    checkBiometricCapabilities();
    loadBiometricSettings();
  }, []);

  const checkBiometricCapabilities = async () => {
    try {
      // Check if Web Authentication API is available
      if ('credentials' in navigator && 'create' in navigator.credentials) {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        setCapabilities({
          isAvailable: available,
          hasFingerprint: available,
          hasFaceID: available,
          hasIris: false
        });
      }
    } catch (error) {
      console.log('Biometric check failed:', error);
    }
  };

  const loadBiometricSettings = () => {
    const saved = localStorage.getItem('biometric-enabled');
    setIsEnabled(saved === 'true');
  };

  const enableBiometric = async (): Promise<boolean> => {
    try {
      if (!capabilities.isAvailable) {
        throw new Error('Biometric authentication not available');
      }

      // Create a credential for biometric authentication
      const credential = await navigator.credentials.create({
        publicKey: {
          challenge: new Uint8Array(32),
          rp: {
            name: "Syria Pay",
            id: window.location.hostname,
          },
          user: {
            id: new Uint8Array(16),
            name: "user@syriapay.com",
            displayName: "Syria Pay User",
          },
          pubKeyCredParams: [{ alg: -7, type: "public-key" }],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required"
          },
          timeout: 60000,
          attestation: "direct"
        }
      });

      if (credential) {
        localStorage.setItem('biometric-enabled', 'true');
        localStorage.setItem('biometric-credential', JSON.stringify({
          id: credential.id,
          type: credential.type
        }));
        setIsEnabled(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Biometric setup failed:', error);
      return false;
    }
  };

  const authenticateWithBiometric = async (): Promise<boolean> => {
    try {
      if (!isEnabled || !capabilities.isAvailable) {
        return false;
      }

      const savedCredential = localStorage.getItem('biometric-credential');
      if (!savedCredential) {
        return false;
      }

      const credentialInfo = JSON.parse(savedCredential);

      const assertion = await navigator.credentials.get({
        publicKey: {
          challenge: new Uint8Array(32),
          allowCredentials: [{
            id: new TextEncoder().encode(credentialInfo.id),
            type: 'public-key'
          }],
          userVerification: 'required',
          timeout: 60000
        }
      });

      return !!assertion;
    } catch (error) {
      console.error('Biometric authentication failed:', error);
      return false;
    }
  };

  const disableBiometric = () => {
    localStorage.removeItem('biometric-enabled');
    localStorage.removeItem('biometric-credential');
    setIsEnabled(false);
  };

  return {
    capabilities,
    isEnabled,
    enableBiometric,
    authenticateWithBiometric,
    disableBiometric
  };
}