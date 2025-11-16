package com.banking.mapper;

import com.banking.dto.UserDto;
import com.banking.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface UserMapper {
    
    UserDto toDto(User user);
    
    User toEntity(UserDto userDto);
}