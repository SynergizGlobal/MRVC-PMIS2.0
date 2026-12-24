package com.mrvc.mrvcbackend.common;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.attribute.PosixFilePermission;
import java.nio.file.attribute.PosixFilePermissions;
import java.util.List;
import java.util.Set;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.multipart.MultipartFile;

public class FileUploads {

    private static final Logger logger =
            LoggerFactory.getLogger(FileUploads.class);

    private static final Set<PosixFilePermission> DIRECTORY_PERMISSIONS =
            PosixFilePermissions.fromString("rwxrwx---");

    private static final Set<PosixFilePermission> FILE_PERMISSIONS =
            PosixFilePermissions.fromString("rw-rw----");

    /**
     * Save a single uploaded file.
     */
    public static void singleFileSaving(
            MultipartFile multipartFile,
            String saveDirectory,
            String fileName)
            throws IllegalStateException, IOException {

        try {
            if (multipartFile != null && !multipartFile.isEmpty()) {

                Path filePath = prepareFilePath(saveDirectory, fileName);

                multipartFile.transferTo(filePath);

                setFilePermissions(filePath);

                logger.info("File saved successfully: {}", filePath);

            }
        } catch (Exception e) {
            logger.error("singleFileSaving() : {}", e.getMessage(), e);
            throw e;
        }
    }

    /**
     * Save byte array into a file.
     */
    public static void bytesInFileSaving(
            byte[] bytes,
            String saveDirectory,
            String fileName)
            throws IllegalStateException, IOException {

        try {
            if (bytes != null && bytes.length > 0) {

                Path filePath = prepareFilePath(saveDirectory, fileName);

                Files.write(filePath, bytes);

                setFilePermissions(filePath);

                logger.info("File saved successfully: {}", filePath);

            }
        } catch (Exception e) {
            logger.error("bytesInFileSaving() : {}", e.getMessage(), e);
            throw e;
        }
    }

    /**
     * Save multiple uploaded files.
     */
    public static void multipleFilesSaving(
            List<MultipartFile> files,
            String saveDirectory)
            throws IllegalStateException, IOException {

        try {
            if (files != null && !files.isEmpty()) {

                for (MultipartFile multipartFile : files) {

                    if (multipartFile != null && !multipartFile.isEmpty()) {

                        String fileName = multipartFile.getOriginalFilename();

                        Path filePath = prepareFilePath(saveDirectory, fileName);

                        multipartFile.transferTo(filePath);

                        setFilePermissions(filePath);

                        logger.info("File saved successfully: {}", filePath);
                    }
                }
            }
        } catch (Exception e) {
            logger.error("multipleFilesSaving() : {}", e.getMessage(), e);
            throw e;
        }
    }

    /**
     * Create directory and prepare the destination file path.
     */
    private static Path prepareFilePath(
            String saveDirectory,
            String fileName) throws IOException {

        if (saveDirectory == null || saveDirectory.trim().isEmpty()) {
            throw new IOException("File saving directory is empty.");
        }

        if (fileName == null || fileName.trim().isEmpty()) {
            throw new IOException("File name is empty.");
        }

        // Prevent directory traversal and path manipulation.
        Path requestedFileName = Paths.get(fileName);

        if (requestedFileName.isAbsolute()
                || requestedFileName.getNameCount() != 1
                || fileName.contains("/")
                || fileName.contains("\\")) {

            throw new IOException("Invalid file name: " + fileName);
        }

        Path directory = Paths.get(saveDirectory).toAbsolutePath().normalize();

        Files.createDirectories(directory);

        setDirectoryPermissions(directory);

        return directory.resolve(fileName).normalize();
    }

    /**
     * Set directory permissions on Linux/Unix systems.
     */
    private static void setDirectoryPermissions(Path directory) {

        try {
            if (Files.getFileStore(directory)
                    .supportsFileAttributeView("posix")) {

                Files.setPosixFilePermissions(
                        directory,
                        DIRECTORY_PERMISSIONS);
            }
        } catch (Exception e) {
            logger.warn("Unable to set directory permissions: {}",
                    e.getMessage());
        }
    }

    /**
     * Set file permissions on Linux/Unix systems.
     */
    private static void setFilePermissions(Path file) {

        try {
            if (Files.exists(file)
                    && Files.getFileStore(file)
                            .supportsFileAttributeView("posix")) {

                Files.setPosixFilePermissions(
                        file,
                        FILE_PERMISSIONS);
            }
        } catch (Exception e) {
            logger.warn("Unable to set file permissions: {}",
                    e.getMessage());
        }
    }
}
