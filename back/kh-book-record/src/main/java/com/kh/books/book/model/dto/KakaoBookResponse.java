package com.kh.books.book.model.dto;

import java.util.List;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class KakaoBookResponse {
    private KakaoMeta meta;                      
	private List<BookResponseDto> documents;
}
