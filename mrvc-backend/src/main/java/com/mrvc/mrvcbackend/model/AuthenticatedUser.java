
package com.mrvc.mrvcbackend.model;

public class AuthenticatedUser {

    private String userId;
    private String userName;
    private String designation;
    private String emailId;
    private String mobileNumber;
    private String landline;
    private String extension;
    private String departmentFk;
    private String reportingToId;
    private String pmisKeyFk;
    private String userRoleNameFk;
    private String userRoleCode;
    private String userTypeFk;
    private String remarks;
    private String userImage;
    private String isPasswordEncrypted;
    private String isTestEnvEnabled;
    private String singleLoginSessionId;
    private String userLoginDetailsId;

    // Getters and Setters

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public String getEmailId() {
        return emailId;
    }

    public void setEmailId(String emailId) {
        this.emailId = emailId;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public void setMobileNumber(String mobileNumber) {
        this.mobileNumber = mobileNumber;
    }

    public String getLandline() {
        return landline;
    }

    public void setLandline(String landline) {
        this.landline = landline;
    }

    public String getExtension() {
        return extension;
    }

    public void setExtension(String extension) {
        this.extension = extension;
    }

    public String getDepartmentFk() {
        return departmentFk;
    }

    public void setDepartmentFk(String departmentFk) {
        this.departmentFk = departmentFk;
    }

    public String getReportingToId() {
        return reportingToId;
    }

    public void setReportingToId(String reportingToId) {
        this.reportingToId = reportingToId;
    }

    public String getPmisKeyFk() {
        return pmisKeyFk;
    }

    public void setPmisKeyFk(String pmisKeyFk) {
        this.pmisKeyFk = pmisKeyFk;
    }

    public String getUserRoleNameFk() {
        return userRoleNameFk;
    }

    public void setUserRoleNameFk(String userRoleNameFk) {
        this.userRoleNameFk = userRoleNameFk;
    }

    public String getUserRoleCode() {
        return userRoleCode;
    }

    public void setUserRoleCode(String userRoleCode) {
        this.userRoleCode = userRoleCode;
    }

    public String getUserTypeFk() {
        return userTypeFk;
    }

    public void setUserTypeFk(String userTypeFk) {
        this.userTypeFk = userTypeFk;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getUserImage() {
        return userImage;
    }

    public void setUserImage(String userImage) {
        this.userImage = userImage;
    }

    public String getIsPasswordEncrypted() {
        return isPasswordEncrypted;
    }

    public void setIsPasswordEncrypted(String isPasswordEncrypted) {
        this.isPasswordEncrypted = isPasswordEncrypted;
    }

    public String getIsTestEnvEnabled() {
        return isTestEnvEnabled;
    }

    public void setIsTestEnvEnabled(String isTestEnvEnabled) {
        this.isTestEnvEnabled = isTestEnvEnabled;
    }

    public String getSingleLoginSessionId() {
        return singleLoginSessionId;
    }

    public void setSingleLoginSessionId(String singleLoginSessionId) {
        this.singleLoginSessionId = singleLoginSessionId;
    }

    public String getUserLoginDetailsId() {
        return userLoginDetailsId;
    }

    public void setUserLoginDetailsId(String userLoginDetailsId) {
        this.userLoginDetailsId = userLoginDetailsId;
    }
}
