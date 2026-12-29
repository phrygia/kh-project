package com.kh.books.book.model.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class Yes24ResponseDto {
    private BookResponseDto<BookListDto> data;
}