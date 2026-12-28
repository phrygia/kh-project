package com.kh.books.book.model.service;

import java.net.URI;
import java.nio.charset.StandardCharsets;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.RequestEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.kh.books.book.model.dao.BookMapper;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class BookService {
	private static final String BASE_URL = "https://dapi.kakao.com/v3/search/book";
	
	private final BookMapper bookMapper;
    private final RestTemplate restTemplate;
	

	@Value("${kakao.rest-api-key}")
	private String kakaoApiKey;
	
	public BookService(BookMapper bookMapper) {
		this.bookMapper = bookMapper;
		this.restTemplate = new RestTemplate();
	}
	
	public String searchBooks(String bookTitle) {
	    URI uri = UriComponentsBuilder.fromUriString(BASE_URL)
                .queryParam("query", bookTitle)
                .encode(StandardCharsets.UTF_8)
                .build()
                .toUri();

	    RequestEntity<Void> request = RequestEntity.get(uri)
                .header("Authorization", "KakaoAK " + kakaoApiKey)  // 여기!
                .build();
	    
	    String result = restTemplate.exchange(request, String.class).getBody();

        log.info("카카오 응답: {}", result);
        return result;
	}

}
 