package com.banking.mapper;

import com.banking.dto.TransactionDto;
import com.banking.entity.Transaction;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TransactionMapper {
    
    @Mapping(source = "fromAccount.accountNumber", target = "fromAccountNumber")
    @Mapping(source = "toAccount.accountNumber", target = "toAccountNumber")
    TransactionDto toDto(Transaction transaction);
    
    @Mapping(source = "fromAccountNumber", target = "fromAccount.accountNumber")
    @Mapping(source = "toAccountNumber", target = "toAccount.accountNumber")
    Transaction toEntity(TransactionDto transactionDto);
}