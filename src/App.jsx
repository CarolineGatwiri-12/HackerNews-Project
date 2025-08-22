import { useEffect, useState } from 'react'
import { Container, Heading, List, ListItem, Spinner, Text } from '@chakra-ui/react';


function App() {
  const [storyIds, setStoryIds] = useState([])
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState([false])


  useEffect(() => {
    const fetchTopStoryIds = async () => {

      try {
        const response =await fetch( ['https://hacker-news.firebaseio.com/v0/topstories.json'] );
        const ids = await response.json();
        setStoryIds(ids.slice(0, 10));
      } catch (error) {
        console.error('Error fetching top story IDs:', error);
      }
    };

    fetchTopStoryIds();
  }, []);

  useEffect(() => {
    const fetchStories = async () => {
      setLoading(true);
      try {
        const storyPromises = storyIds.map(id =>
          fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(res => res.json())
        );
        const storiesData =await Promise.all(storyPromises);
        setStories(storiesData);
      } catch (error) {
        console.error('Error fetching stories:', error);
      } finally {
        setLoading(false);
      }
      };

      if (storyIds.length > 0) {
        fetchStories();
      }
    }, [storyIds]);

    return (
      <Container maxW="container.md" py={8}>
        <Heading mb={4}>Top Stories From Hacker News</Heading>
        {loading ? (
          <Spinner size="xl" />
        ) : (
          <List spacing={3}>
            {stories.map(story => (
              <ListItem key={story.id}>
              <Text fontSize="lg">
                <a href={story.url} target="_blank" rel="noopener noreferrer">{story.title}</a>
              </Text>
              <Text fontSize="sm" color="gray.500">by {story.by}</Text>
              </ListItem>
            ))}
          </List>
        )}
      </Container>
    );

  }

  export default App;
 