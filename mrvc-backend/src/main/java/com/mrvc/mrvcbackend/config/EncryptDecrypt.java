package com.mrvc.mrvcbackend.config;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.io.UnsupportedEncodingException;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.security.DigestException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Arrays;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.CipherOutputStream;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.SealedObject;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;

import org.apache.commons.codec.binary.Base64;

public class EncryptDecrypt {

    private static final String SECRET_KEY_1 = "ssdkF$HUy2A#D%kd";
    private static final String SECRET_KEY_2 = "weJiSEvR5yAC5ftB";

    public EncryptDecrypt() throws UnsupportedEncodingException,
            NoSuchPaddingException, NoSuchAlgorithmException {
        // Retained for compatibility with existing constructor calls.
        // Cipher instances are now created locally in each method.
    }

    private static Cipher createCipher(int mode)
            throws NoSuchAlgorithmException,
            NoSuchPaddingException,
            java.security.InvalidKeyException,
            java.security.InvalidAlgorithmParameterException {

        IvParameterSpec ivParameterSpec =
                new IvParameterSpec(SECRET_KEY_1.getBytes(StandardCharsets.UTF_8));

        SecretKeySpec secretKeySpec =
                new SecretKeySpec(SECRET_KEY_2.getBytes(StandardCharsets.UTF_8), "AES");

        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");

        cipher.init(mode, secretKeySpec, ivParameterSpec);

        return cipher;
    }

    /**
     * Encrypt the string with the existing PMIS algorithm.
     *
     * Existing encryption format is preserved for database compatibility.
     */
    public static String encrypt(String toBeEncrypt)
            throws NoSuchPaddingException,
            NoSuchAlgorithmException,
            java.security.InvalidAlgorithmParameterException,
            java.security.InvalidKeyException,
            BadPaddingException,
            IllegalBlockSizeException,
            NullPointerException {

        Cipher cipher = createCipher(Cipher.ENCRYPT_MODE);

        byte[] encrypted = cipher.doFinal(toBeEncrypt.getBytes());

        return Base64.encodeBase64String(encrypted);
    }

    public static Object encryptObject(Object object)
            throws NoSuchPaddingException,
            NoSuchAlgorithmException,
            java.security.InvalidAlgorithmParameterException,
            java.security.InvalidKeyException,
            BadPaddingException,
            IllegalBlockSizeException,
            IOException {

        Cipher cipher = createCipher(Cipher.ENCRYPT_MODE);

        SealedObject sealed = new SealedObject((Serializable) object, cipher);

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        CipherOutputStream cipherOutputStream =
                new CipherOutputStream(outputStream, cipher);

        ObjectOutputStream oos =
                new ObjectOutputStream(cipherOutputStream);

        oos.writeObject(sealed);
        cipherOutputStream.close();

        byte[] values = outputStream.toByteArray();

        byte[] base64encoded = Base64.encodeBase64(values);

        System.out.println("Object encrypted");

        return sealed;
    }

    /**
     * Decrypt string encrypted using encrypt().
     */
    public static String decryptX(String encrypted)
            throws java.security.InvalidAlgorithmParameterException,
            java.security.InvalidKeyException,
            BadPaddingException,
            IllegalBlockSizeException,
            NoSuchAlgorithmException,
            NoSuchPaddingException {

        Cipher cipher = createCipher(Cipher.DECRYPT_MODE);

        byte[] decryptedBytes =
                cipher.doFinal(Base64.decodeBase64(encrypted));

        return new String(decryptedBytes);
    }

    @SuppressWarnings("unchecked")
    public static <T> T decryptObject(Serializable object)
            throws java.security.InvalidAlgorithmParameterException,
            java.security.InvalidKeyException,
            BadPaddingException,
            IllegalBlockSizeException,
            ClassNotFoundException,
            IOException,
            NoSuchAlgorithmException,
            NoSuchPaddingException {

        Cipher cipher = createCipher(Cipher.DECRYPT_MODE);

        Object decryptobj = ((SealedObject) object).getObject(cipher);

        System.out.println("Object decrypted");

        return (T) decryptobj;
    }

    public static String base64Encode(String token) {

        byte[] encodedBytes =
                java.util.Base64.getEncoder().encode(token.getBytes());

        return new String(encodedBytes, Charset.forName("UTF-8"));
    }

    public static String base64Decode(String token) {

        byte[] decodedBytes =
                java.util.Base64.getDecoder().decode(token.getBytes());

        return new String(decodedBytes, Charset.forName("UTF-8"));
    }

    //------------------------------------------------------------------------------------------------------------

    public static String decrypt(String cipherText) {

        String decryptedText = null;

        byte[] cipherData =
                java.util.Base64.getDecoder().decode(cipherText);

        byte[] saltData =
                Arrays.copyOfRange(cipherData, 8, 16);

        try {

            MessageDigest md5 = MessageDigest.getInstance("MD5");

            final byte[][] keyAndIV =
                    GenerateKeyAndIV(
                            32,
                            16,
                            1,
                            saltData,
                            SECRET_KEY_1.getBytes(StandardCharsets.UTF_8),
                            md5
                    );

            SecretKeySpec key =
                    new SecretKeySpec(keyAndIV[0], "AES");

            IvParameterSpec iv =
                    new IvParameterSpec(keyAndIV[1]);

            byte[] encrypted =
                    Arrays.copyOfRange(cipherData, 16, cipherData.length);

            Cipher aesCBC =
                    Cipher.getInstance("AES/CBC/PKCS5Padding");

            aesCBC.init(Cipher.DECRYPT_MODE, key, iv);

            byte[] decryptedData = aesCBC.doFinal(encrypted);

            decryptedText =
                    new String(decryptedData, StandardCharsets.UTF_8);

            return decryptedText;

        } catch (Exception ex) {

            // LOGGER.error("error on decrypt: " + ex.getMessage());
            return decryptedText;
        }
    }

    public static byte[][] GenerateKeyAndIV(
            int keyLength,
            int ivLength,
            int iterations,
            byte[] salt,
            byte[] password,
            MessageDigest md) {

        int digestLength = md.getDigestLength();

        int requiredLength =
                (keyLength + ivLength + digestLength - 1)
                        / digestLength * digestLength;

        byte[] generatedData = new byte[requiredLength];

        int generatedLength = 0;

        try {

            md.reset();

            // Repeat process until sufficient data has been generated
            while (generatedLength < keyLength + ivLength) {

                // Digest data (last digest if available, password data, salt if available)
                if (generatedLength > 0) {
                    md.update(
                            generatedData,
                            generatedLength - digestLength,
                            digestLength
                    );
                }

                md.update(password);

                if (salt != null) {
                    md.update(salt, 0, 8);
                }

                md.digest(generatedData, generatedLength, digestLength);

                // additional rounds
                for (int i = 1; i < iterations; i++) {
                    md.update(generatedData, generatedLength, digestLength);
                    md.digest(generatedData, generatedLength, digestLength);
                }

                generatedLength += digestLength;
            }

            // Copy key and IV into separate byte arrays
            byte[][] result = new byte[2][];

            result[0] =
                    Arrays.copyOfRange(generatedData, 0, keyLength);

            if (ivLength > 0) {
                result[1] =
                        Arrays.copyOfRange(
                                generatedData,
                                keyLength,
                                keyLength + ivLength
                        );
            }

            return result;

        } catch (DigestException e) {

            throw new RuntimeException(e);

        } finally {

            // Clean out temporary data
            Arrays.fill(generatedData, (byte) 0);
        }
    }
}

