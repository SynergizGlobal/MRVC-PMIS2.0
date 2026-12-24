
package com.mrvc.mrvcbackend.dao;

import java.sql.SQLException;

import com.mrvc.mrvcbackend.exception.NoKeyException;
import com.mrvc.mrvcbackend.exception.NotEnabledTestEnv;
import com.mrvc.mrvcbackend.model.AuthenticatedUser;

public interface LoginDao {

    AuthenticatedUser validateUser(
            String username,
            String password,
            String single_login_session_id
    ) throws Exception, SQLException, NoKeyException, NotEnabledTestEnv;

    String getSingleLoginSessionId(String userId) throws SQLException;
}
