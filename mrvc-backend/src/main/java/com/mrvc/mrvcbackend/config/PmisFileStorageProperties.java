
package com.mrvc.mrvcbackend.config;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class PmisFileStorageProperties {

    @Value("${pmis.file.upload-dir}")
    private String uploadDirectory;

    /**
     * Returns the root upload directory.
     */
    public String getUploadDirectory() {
        return Paths.get(uploadDirectory)
                .toAbsolutePath()
                .normalize()
                .toString();
    }

    /**
     * Creates and returns a module-specific directory.
     */
    public String getDirectory(String folderName) throws IOException {

        Path baseDirectory = Paths.get(getUploadDirectory())
                .toAbsolutePath()
                .normalize();

        Path directory = baseDirectory.resolve(folderName)
                .normalize();

        // Prevent directory traversal outside PMIS_UPLOADS.
        if (!directory.startsWith(baseDirectory)
                || directory.equals(baseDirectory)) {
            throw new IOException("Invalid upload directory: " + folderName);
        }

        Files.createDirectories(directory);

        return directory.toString() + java.io.File.separator;
    }

    public String getIssueFilesPath() throws IOException {
        return getDirectory("ISSUE_FILES");
    }

    public String getSafetyFilesPath() throws IOException {
        return getDirectory("SAFETY_FILES");
    }

    public String getFobGalleryPath() throws IOException {
        return getDirectory("FOB_GALLERY");
    }

    public String getFobFilesPath() throws IOException {
        return getDirectory("FOB_FILES");
    }

    public String getDroneSurveyPath() throws IOException {
        return getDirectory("DRONE_SURVEY");
    }

    public String getUserImagesPath() throws IOException {
        return getDirectory("USER_IMAGES");
    }

    public String getDesignFilesPath() throws IOException {
        return getDirectory("DESIGN_FILES");
    }

    public String getP6FilesPath() throws IOException {
        return getDirectory("P6_FILES");
    }

    public String getFortnightPlanUploadRemarksPath() throws IOException {
        return getDirectory("FORTNIGHT_PLAN_UPLOAD_REMARKS_PATH");
    }

    public String getQuarterlyPlanUploadPath() throws IOException {
        return getDirectory("QUARTERLY_PLAN_UPLOAD_PATH");
    }

    public String getWebDocumentsPath() throws IOException {
        return getDirectory("WEB_DOCUMENTS");
    }

    public String getProjectGalleryPath() throws IOException {
        return getDirectory("PROJECT_GALLERY");
    }

    public String getTrainingGalleryPath() throws IOException {
        return getDirectory("TRAINING_GALLERY");
    }

    public String getActivitiesUploadFilesPath() throws IOException {
        return getDirectory("ACTIVITIES_UPLOAD_FILES");
    }

    public String getRiskAssessmentUploadedFilesPath() throws IOException {
        return getDirectory("RISK_ASSESSMENT_UPLOADED_FILES");
    }

    public String getPmisManualsPath() throws IOException {
        return getDirectory("PMIS_MANUALS");
    }

    public String getStructureFilesPath() throws IOException {
        return getDirectory("STRUCTURE_FILES");
    }

    public String getUtilityShiftingFilesPath() throws IOException {
        return getDirectory("UTILITY_SHIFTING_FILES");
    }
}
