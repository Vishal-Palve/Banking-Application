package com.banking.mapper;

import com.banking.dto.AccountDto;
import com.banking.entity.Account;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface AccountMapper {
    
    @Mapping(source = "user.id", target = "userId")
    AccountDto toDto(Account account);
    
    @Mapping(source = "userId", target = "user.id")
    Account toEntity(AccountDto accountDto);
}